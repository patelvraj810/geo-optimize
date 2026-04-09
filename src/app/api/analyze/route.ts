import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { runGeoAnalysis, calculateGeoScore } from "@/lib/geo-engine";
import type { AnalyzeRequest, AnalyzeResponse, Plan } from "@/types";
import { PLAN_LIMITS } from "@/types";

// Check if Supabase is properly configured
function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key"
  );
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body: AnalyzeRequest = await request.json();
    const { url, brand_name, queries } = body;

    if (!url || !brand_name || !queries || queries.length === 0) {
      return NextResponse.json(
        { error: "url, brand_name, and queries are required" },
        { status: 400 }
      );
    }

    let plan: Plan = "free";
    let userId: string | null = null;
    let analysisId = `demo-${Date.now()}`;

    // If Supabase is configured, check auth and plan
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      userId = user.id;

      // Check plan limits
      const { data: profile } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", user.id)
        .single();

      plan = (profile?.plan || "free") as Plan;
      const limits = PLAN_LIMITS[plan];

      if (queries.length > limits.queries_per_analysis) {
        return NextResponse.json(
          {
            error: `Plan limit: max ${limits.queries_per_analysis} queries per analysis. Upgrade for more.`,
            max_queries: limits.queries_per_analysis,
          },
          { status: 403 }
        );
      }

      // Check monthly usage
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const { count } = await supabase
        .from("analyses")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", startOfMonth.toISOString());

      if (count !== null && count >= limits.analyses_per_month) {
        return NextResponse.json(
          {
            error: `Plan limit: ${limits.analyses_per_month} analyses/month reached. Upgrade for more.`,
            usage: count,
            limit: limits.analyses_per_month,
          },
          { status: 403 }
        );
      }

      // Create analysis record (pending)
      const { data: analysis, error: insertError } = await supabase
        .from("analyses")
        .insert({
          user_id: user.id,
          url,
          brand_name,
          queries,
          status: "running",
          geo_score: 0,
          results: {},
        })
        .select("id")
        .single();

      if (insertError || !analysis) {
        return NextResponse.json(
          { error: "Failed to create analysis" },
          { status: 500 }
        );
      }

      analysisId = analysis.id;
    }

    // Run the GEO analysis (real engine)
    const results = await runGeoAnalysis({ url, brand_name, queries });
    const geoScore = calculateGeoScore(results);

    // Update analysis with results if Supabase is configured
    if (isSupabaseConfigured() && userId) {
      const supabase = await createClient();
      const { error: updateError } = await supabase
        .from("analyses")
        .update({
          results,
          geo_score: geoScore,
          status: "complete",
          updated_at: new Date().toISOString(),
        })
        .eq("id", analysisId);

      if (updateError) {
        console.error("Failed to update analysis:", updateError);
      }
    }

    const response: AnalyzeResponse = {
      analysis_id: analysisId,
      status: "complete",
      geo_score: geoScore,
      results,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
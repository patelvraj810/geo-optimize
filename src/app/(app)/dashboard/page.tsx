export const dynamic = 'force-dynamic';
import { createClient } from "@/lib/supabase/server";
import { EnhancedDashboard } from "@/components/dashboard/enhanced-dashboard";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import type { Analysis } from "@/types";

// Check if Supabase is properly configured
function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key"
  );
}

export default async function DashboardPage() {
  // Demo mode when Supabase is not configured
  if (!isSupabaseConfigured()) {
    return (
      <DashboardContent
        analyses={[]}
        monthlyUsage={0}
        plan="free"
      />
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Get recent analyses
  const { data: analyses } = await supabase
    .from("analyses")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  // Get usage stats
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const { count } = await supabase
    .from("analyses")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", startOfMonth.toISOString());

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  return (
    <EnhancedDashboard
      analyses={(analyses as Analysis[]) || []}
      monthlyUsage={count || 0}
      plan={profile?.plan || "free"}
    />
  );
}
export const dynamic = 'force-dynamic';
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// Check if Supabase is properly configured
function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key"
  );
}

export default async function ReportsPage() {
  // Demo mode
  if (!isSupabaseConfigured()) {
    return (
      <div className="p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your past GEO analyses
          </p>
        </div>
        <div className="text-center py-16 text-muted-foreground">
          <p>No analyses yet. Run your first analysis from the dashboard.</p>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: analyses } = await supabase
    .from("analyses")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-muted-foreground mt-1">
          View and manage your past GEO analyses
        </p>
      </div>

      {!analyses || analyses.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p>No analyses yet. Run your first analysis from the dashboard.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {analyses.map((analysis: Record<string, unknown>) => {
            const score = analysis.geo_score as number;
            const scoreColor =
              score >= 70 ? "text-green-600" : score >= 40 ? "text-yellow-600" : "text-red-600";

            return (
              <div
                key={analysis.id as string}
                className="border rounded-lg p-4 flex items-center justify-between hover:shadow-sm transition-shadow"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium">{analysis.brand_name as string}</h3>
                  <p className="text-sm text-muted-foreground truncate">
                    {analysis.url as string}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(analysis.created_at as string).toLocaleDateString()} · {(analysis.queries as string[]).length} queries
                  </p>
                </div>
                <div className="ml-4 flex items-center gap-4">
                  <div className={`text-2xl font-bold ${scoreColor}`}>{score}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
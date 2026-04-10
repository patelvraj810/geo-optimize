export const dynamic = 'force-dynamic';
import { createClient } from "@/lib/supabase/server";
import { AnalyzeClient } from "./analyze-client";

// Check if Supabase is properly configured
function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key"
  );
}

export default async function AnalyzePageRoute() {
  // If Supabase is not configured, render in demo mode
  if (!isSupabaseConfigured()) {
    return <AnalyzeClient plan="free" />;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  return <AnalyzeClient plan={profile?.plan || "free"} />;
}
import { createClient } from "@/lib/supabase/server";
import { AnalyzeClient } from "./analyze-client";

export default async function AnalyzePageRoute() {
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
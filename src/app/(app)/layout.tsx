import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/dashboard/sidebar";

export const dynamic = 'force-dynamic';

// Check if Supabase is properly configured
function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key"
  );
}

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // If Supabase is not configured, render in demo mode (no auth)
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen flex">
        <Sidebar email="demo@geo-tool.app" fullName="Demo User" plan="free" />
        <main className="flex-1 overflow-auto">{children}</main>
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

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, full_name, email")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen flex">
      <Sidebar
        email={profile?.email || user.email || ""}
        fullName={profile?.full_name || null}
        plan={profile?.plan || "free"}
      />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
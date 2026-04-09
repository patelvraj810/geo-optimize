import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabaseUrl || !supabaseKey) { console.error('Missing env vars'); process.exit(1); }

const supabase = createClient(supabaseUrl, supabaseKey, {
  db: { schema: "public" },
  auth: { autoRefreshToken: false, persistSession: false },
});

async function applySchema() {
  // 1. Create profiles table
  console.log("Creating profiles table...");
  const { error: e1 } = await supabase.from("profiles").select("id").limit(1);
  if (e1 && e1.code === "42P01") {
    console.log("  profiles table doesn't exist yet — must create via SQL editor");
  } else if (e1) {
    console.log("  profiles check:", e1.message);
  } else {
    console.log("  ✓ profiles table already exists");
  }

  // 2. Check analyses table
  console.log("Checking analyses table...");
  const { error: e2 } = await supabase.from("analyses").select("id").limit(1);
  if (e2 && e2.code === "42P01") {
    console.log("  analyses table doesn't exist yet — must create via SQL editor");
  } else if (e2) {
    console.log("  analyses check:", e2.message);
  } else {
    console.log("  ✓ analyses table already exists");
  }

  // 3. Try inserting a test row into profiles to verify
  console.log("\nTables need to be created via the Supabase Dashboard SQL Editor.");
  console.log("URL: https://supabase.com/dashboard/project/vekmjsebxutpjkwalosm/sql");
  console.log("\nPaste the contents of supabase/schema.sql into the SQL Editor and click Run.");
}

applySchema().catch(console.error);
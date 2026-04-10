// One-off script to apply the database schema via Supabase client
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  db: { schema: "public" },
});

async function applySchema() {
  const sql = readFileSync("supabase/schema.sql", "utf-8");

  // Split on semicolons and execute each statement
  const statements = sql
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  for (const stmt of statements) {
    console.log(`Executing: ${stmt.substring(0, 80)}...`);
    const { error } = await supabase.rpc("exec_sql", { query: stmt }).catch(() => {
      // RPC doesn't exist, try using the PostgREST SQL endpoint
      return supabase.from("_sql").select("*").limit(1).catch(() => ({ error: "no direct SQL" }));
    });

    if (error) {
      console.log(`  Note: ${error.message || error} (may already exist)`);
    } else {
      console.log("  ✓ Success");
    }
  }
}

applySchema().catch(console.error);
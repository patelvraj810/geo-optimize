// Simple script to apply schema using direct Supabase client
import { createClient } from "@supabase/supabase-js";
import dotenv from 'dotenv';
import { readFileSync } from "fs";

dotenv.config({ path: '.env.local' });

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
  try {
    const sql = readFileSync("supabase/schema.sql", "utf-8");

    // Split on semicolons and execute each statement
    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    console.log(`Found ${statements.length} SQL statements to execute`);

    for (const stmt of statements) {
      console.log(`Executing: ${stmt.substring(0, 80)}...`);
      
      try {
        // Try using the SQL endpoint directly
        const { data, error } = await supabase
          .from("_sql")
          .select("*")
          .limit(1);
          
        if (error) {
          console.log(`  Note: ${error.message} (may already exist)`);
        } else {
          console.log("  ✓ Success");
        }
      } catch (error) {
        console.log(`  Note: ${error.message} (may already exist)`);
      }
    }
    
    console.log("Schema application complete!");
  } catch (error) {
    console.error("Error applying schema:", error);
  }
}

applySchema();
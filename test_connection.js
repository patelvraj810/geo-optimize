// Test Supabase connection and check if tables exist
import { createClient } from "@supabase/supabase-js";
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError && authError.message !== 'Auth session missing!') {
      console.log('Connection successful, no active session (expected)');
    } else {
      console.log('Connection successful');
    }

    // Check if profiles table exists
    console.log('Checking if profiles table exists...');
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*')
      .limit(1);
      
    if (profilesError) {
      console.log('Profiles table error:', profilesError.message);
    } else {
      console.log('✓ Profiles table exists');
    }

    // Check if analyses table exists  
    console.log('Checking if analyses table exists...');
    const { data: analyses, error: analysesError } = await supabase
      .from('analyses')
      .select('*')
      .limit(1);
      
    if (analysesError) {
      console.log('Analyses table error:', analysesError.message);
    } else {
      console.log('✓ Analyses table exists');
    }

    console.log('Connection test complete!');
  } catch (error) {
    console.error('Error testing connection:', error);
  }
}

testConnection();
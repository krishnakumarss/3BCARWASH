import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

// Create the client lazily so a missing configuration never crashes the whole
// site at load time (which shows up as a blank screen). Callers already handle
// thrown errors and show a friendly message instead.
export function getSupabase(): SupabaseClient {
  if (client) return client;
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Supabase is not configured: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    throw new Error('Supabase is not configured.');
  }
  client = createClient(supabaseUrl, supabaseAnonKey);
  return client;
}

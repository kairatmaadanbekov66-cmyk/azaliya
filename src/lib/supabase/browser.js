import { createBrowserClient } from '@supabase/ssr';

// For Client Components in the admin panel — carries the logged-in session (cookies),
// unlike src/lib/supabaseClient.js which is the anon-only client used by the public site.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

// For Server Components / Route Handlers — runs queries as the logged-in user,
// so Postgres RLS (owner sees everything, filial_admin sees only their filial) applies.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Called from a Server Component that can't set cookies — middleware refreshes the
            // session on the next request, so this is safe to ignore.
          }
        },
      },
    }
  );
}

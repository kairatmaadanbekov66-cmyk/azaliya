import { updateSession } from './lib/supabase/middleware';

// Redirect-to-login UX only — the real access control is Postgres RLS plus the
// server-side role check in src/app/admin/layout.jsx, not this proxy.
export async function proxy(request) {
  return updateSession(request);
}

export const config = {
  matcher: ['/admin/:path*'],
};

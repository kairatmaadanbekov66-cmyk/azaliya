import { createClient } from './supabase/server';

// Server-only: current logged-in admin's role + filial, or null if not signed in / no profile row.
export async function getProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, full_name, role, filial_id, filials(name)')
    .eq('id', user.id)
    .single();

  if (!profile) return { id: user.id, email: user.email, role: null, filial_id: null };

  return { ...profile, email: user.email };
}

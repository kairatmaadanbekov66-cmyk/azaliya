import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const anon = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);
const service = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);

// No .select() here on purpose — this matches src/lib/logLead.js exactly. Requesting the row
// back (return=representation) would also require a SELECT policy, which anon deliberately
// doesn't have (staff-only read) — that combination correctly throws, this fire-and-forget
// shape correctly doesn't.
const { error: insertError } = await anon
  .from('leads')
  .insert({ channel: 'whatsapp', product: 'smoke-test bouquet', source_page: '/smoke-test' });

if (insertError) {
  console.error('INSERT FAILED (anon key, as the browser would do it):', insertError.message);
  process.exit(1);
}
console.log('Anon insert OK (fire-and-forget, no RETURNING — matches the real app code path)');

const { data: viaAnonSelect } = await anon.from('leads').select('id').limit(1);
console.log('Anon SELECT allowed?', viaAnonSelect && viaAnonSelect.length > 0 ? 'YES (should be NO)' : 'no, correctly blocked by RLS');

const { data: rows, error: selectError } = await service
  .from('leads')
  .select('*')
  .eq('source_page', '/smoke-test');

if (selectError) {
  console.error('Service-role SELECT failed:', selectError.message);
  process.exit(1);
}
console.log('Service role sees', rows.length, 'test row(s):', rows);

if (rows.length) {
  const { error: deleteError } = await service.from('leads').delete().eq('source_page', '/smoke-test');
  console.log('Cleanup:', deleteError ? deleteError.message : 'ok');
}

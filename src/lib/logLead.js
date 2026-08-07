import { supabase } from './supabaseClient';

// Fire-and-forget: never blocks the tel:/wa.me navigation that triggered it.
export function logLead({ channel, product }) {
  const params = new URLSearchParams(window.location.search);

  supabase
    .from('leads')
    .insert({
      channel,
      product: product || null,
      source_page: window.location.pathname,
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
    })
    .then(({ error }) => {
      if (error) console.error('Не удалось записать заявку в базу:', error);
    });
}

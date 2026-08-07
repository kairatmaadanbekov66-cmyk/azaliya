alter table public.leads
  add column channel text check (channel in ('whatsapp', 'call'));

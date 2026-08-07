-- Azaliya Flowers Two — core schema
-- Roles: owner (sees/edits everything), filial_admin (scoped to their own filial)

create extension if not exists pgcrypto;

-- ── filials ──────────────────────────────────────────────────────────────
create table public.filials (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  address text not null,
  phone text,
  opening_hours text not null default 'Mo-Su 00:00-24:00',
  lat double precision,
  lng double precision,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── profiles (1:1 with auth.users; assigns role + home filial) ─────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null check (role in ('owner', 'filial_admin')),
  filial_id uuid references public.filials (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ── leads (from WhatsApp/call click-throughs on the public site) ───────────
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text,
  phone text,
  product text,
  filial_id uuid references public.filials (id) on delete set null,
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'in_progress', 'done', 'cancelled')),
  notes text
);

create index leads_filial_id_idx on public.leads (filial_id);
create index leads_status_idx on public.leads (status);
create index leads_created_at_idx on public.leads (created_at desc);

-- ── daily_revenue (manual end-of-day entry per filial — no POS integration) ─
create table public.daily_revenue (
  id uuid primary key default gen_random_uuid(),
  filial_id uuid not null references public.filials (id) on delete cascade,
  revenue_date date not null,
  amount numeric(12, 2) not null,
  orders_count int,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (filial_id, revenue_date)
);

-- ── shifts (who's working, per filial) ──────────────────────────────────
create table public.shifts (
  id uuid primary key default gen_random_uuid(),
  filial_id uuid not null references public.filials (id) on delete cascade,
  staff_name text not null,
  shift_date date not null,
  start_time time,
  end_time time,
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now()
);

create index shifts_filial_date_idx on public.shifts (filial_id, shift_date);

-- ── promos (owner-editable, replaces hardcoded PROMOS in content.js) ──────
create table public.promos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  tag text,
  tag_class text,
  title text not null,
  body text,
  price text,
  was text,
  image text,
  video text,
  image_label text,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── rose_prices (owner-editable, replaces hardcoded ROSE_PRICES) ──────────
create table public.rose_prices (
  id uuid primary key default gen_random_uuid(),
  count_label text not null,
  price_40 text,
  price_70 text,
  sort_order int not null default 0
);

-- ── updated_at trigger ──────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_filials_updated_at before update on public.filials
  for each row execute function public.set_updated_at();
create trigger trg_leads_updated_at before update on public.leads
  for each row execute function public.set_updated_at();
create trigger trg_promos_updated_at before update on public.promos
  for each row execute function public.set_updated_at();

-- ── role helpers (security definer so RLS on profiles doesn't recurse) ────
create or replace function public.current_role()
returns text
language sql security definer stable
set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.current_filial_id()
returns uuid
language sql security definer stable
set search_path = public
as $$
  select filial_id from public.profiles where id = auth.uid()
$$;

-- ── RLS ─────────────────────────────────────────────────────────────────
alter table public.filials enable row level security;
alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.daily_revenue enable row level security;
alter table public.shifts enable row level security;
alter table public.promos enable row level security;
alter table public.rose_prices enable row level security;

-- filials: public site reads them; only the owner edits the network
create policy "filials_public_read" on public.filials
  for select using (true);
create policy "filials_owner_write" on public.filials
  for all using (public.current_role() = 'owner')
  with check (public.current_role() = 'owner');

-- profiles: everyone can read their own row only; managed via service role otherwise
create policy "profiles_self_read" on public.profiles
  for select using (id = auth.uid());

-- leads: the public site can create leads anonymously; staff read/update their scope
create policy "leads_public_insert" on public.leads
  for insert to anon, authenticated with check (true);
create policy "leads_staff_read" on public.leads
  for select using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );
create policy "leads_staff_update" on public.leads
  for update using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  )
  with check (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );

-- daily_revenue: filial admins see/enter only their own filial; owner sees all
create policy "revenue_staff_read" on public.daily_revenue
  for select using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );
create policy "revenue_staff_insert" on public.daily_revenue
  for insert with check (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );
create policy "revenue_staff_update" on public.daily_revenue
  for update using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  )
  with check (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );

-- shifts: same scoping pattern as revenue
create policy "shifts_staff_read" on public.shifts
  for select using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );
create policy "shifts_staff_insert" on public.shifts
  for insert with check (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );
create policy "shifts_staff_update" on public.shifts
  for update using (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  )
  with check (
    public.current_role() = 'owner' or filial_id = public.current_filial_id()
  );

-- promos / rose_prices: public reads active content, owner edits everything
create policy "promos_public_read" on public.promos
  for select using (is_active = true or public.current_role() = 'owner');
create policy "promos_owner_write" on public.promos
  for all using (public.current_role() = 'owner')
  with check (public.current_role() = 'owner');

create policy "rose_prices_public_read" on public.rose_prices
  for select using (true);
create policy "rose_prices_owner_write" on public.rose_prices
  for all using (public.current_role() = 'owner')
  with check (public.current_role() = 'owner');

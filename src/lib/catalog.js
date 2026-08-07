import { createClient } from '@supabase/supabase-js';
import snapshot from '../data/catalog-snapshot.json';

// Публичный клиент без кук: каталог читают все, сессия не нужна. Именно поэтому
// страницы каталога остаются статическими — cookies() из server.js сделал бы их
// динамическими на каждый запрос.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

// Строка из базы -> форма, которую уже ждут компоненты (camelCase, как в content.js).
function toPromo(row) {
  return {
    id: `promo-${row.slug}`,
    slug: row.slug,
    category: row.category,
    featured: row.featured,
    tag: row.tag,
    tagClass: row.tag_class,
    title: row.title,
    body: row.body,
    price: row.price,
    was: row.was,
    image: row.image,
    video: row.video,
    imageLabel: row.image_label,
    details: row.details ?? [],
  };
}

// Если база недоступна на билде или в рантайме — отдаём снимок каталога из репозитория,
// чтобы сайт не превратился в пустую витрину. Снимок пересобирается из базы перед каждой
// сборкой (npm run prebuild -> scripts/dump-catalog.mjs), поэтому он не устаревает сам по себе.
function fallbackPromos() {
  return snapshot.promos;
}

export async function getPromos() {
  const { data, error } = await supabase
    .from('promos')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (error || !data?.length) {
    if (error) console.error('Каталог: не смог прочитать promos, отдаю запасной из кода —', error.message);
    return fallbackPromos();
  }
  return data.map(toPromo);
}

export async function getPromo(slug) {
  const promos = await getPromos();
  return promos.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedPromos() {
  const promos = await getPromos();
  return promos.filter((p) => p.featured);
}

export async function getPromosByCategory(categories) {
  const promos = await getPromos();
  return promos.filter((p) => categories.includes(p.category));
}

export async function getRosePrices() {
  const { data, error } = await supabase
    .from('rose_prices')
    .select('*')
    .order('sort_order');

  if (error || !data?.length) {
    if (error) console.error('Каталог: не смог прочитать rose_prices —', error.message);
    return snapshot.rosePrices;
  }
  return data.map((r) => ({ count: r.count_label, p40: r.price_40, p70: r.price_70 }));
}

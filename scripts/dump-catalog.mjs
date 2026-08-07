// Снимает актуальный каталог из базы в src/data/catalog-snapshot.json.
// Запускается автоматически перед каждой сборкой (npm run prebuild), поэтому
// запасной каталог в коде всегда свежий — на момент последнего деплоя.
// Если база недоступна, скрипт молча выходит и остаётся прошлый снимок.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from 'pg';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'src', 'data', 'catalog-snapshot.json');

dotenv.config({ path: '.env.local', quiet: true });

const conn = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!conn) {
  console.warn('dump-catalog: нет строки подключения — оставляю прошлый снимок');
  process.exit(0);
}

const url = new URL(conn);
url.searchParams.delete('sslmode');
const c = new Client({ connectionString: url.toString(), ssl: { rejectUnauthorized: false } });

try {
  await c.connect();
  const { rows: promos } = await c.query(
    `select slug, tag, tag_class, title, body, price, was, image, video, image_label,
            category, featured, details
     from promos where is_active order by sort_order`
  );
  const { rows: prices } = await c.query(
    'select count_label, price_40, price_70 from rose_prices order by sort_order'
  );

  if (!promos.length) {
    console.warn('dump-catalog: база вернула пустой каталог — оставляю прошлый снимок');
    process.exit(0);
  }

  const snapshot = {
    // Файл генерируется автоматически. Руками не править — правки затрёт следующая сборка.
    // Источник правды — таблица promos в Supabase, редактируется в /admin/tseny.
    generatedAt: new Date().toISOString(),
    promos: promos.map((r) => ({
      id: `promo-${r.slug}`,
      slug: r.slug,
      category: r.category,
      featured: r.featured,
      tag: r.tag,
      tagClass: r.tag_class,
      title: r.title,
      body: r.body,
      price: r.price,
      was: r.was,
      image: r.image,
      video: r.video,
      imageLabel: r.image_label,
      details: r.details ?? [],
    })),
    rosePrices: prices.map((r) => ({ count: r.count_label, p40: r.price_40, p70: r.price_70 })),
  };

  writeFileSync(OUT, JSON.stringify(snapshot, null, 2) + '\n');
  console.log(`dump-catalog: снимок обновлён — ${snapshot.promos.length} товаров, ${snapshot.rosePrices.length} строк прайса`);
} catch (e) {
  console.warn('dump-catalog: не смог прочитать базу, оставляю прошлый снимок —', e.message);
} finally {
  await c.end().catch(() => {});
}

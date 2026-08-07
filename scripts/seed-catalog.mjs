// Заливает каталог из src/data/content.js в таблицы promos и rose_prices.
// Идемпотентно: upsert по slug, порядок берётся из массива в коде.
// Запуск: node scripts/seed-catalog.mjs
import { Client } from 'pg';
import dotenv from 'dotenv';
import { PROMOS, ROSE_PRICES } from '../src/data/content.js';
import { slugFor } from '../src/lib/slug.js';

dotenv.config({ path: '.env.local', quiet: true });

const url = new URL(process.env.POSTGRES_URL_NON_POOLING);
url.searchParams.delete('sslmode');
const c = new Client({ connectionString: url.toString(), ssl: { rejectUnauthorized: false } });

await c.connect();
try {
  await c.query('begin');

  const slugs = PROMOS.map(slugFor);

  for (const [i, p] of PROMOS.entries()) {
    await c.query(
      `insert into promos
         (slug, tag, tag_class, title, body, price, was, image, video, image_label,
          category, featured, details, is_active, sort_order, updated_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,true,$14, now())
       on conflict (slug) do update set
         tag = excluded.tag, tag_class = excluded.tag_class, title = excluded.title,
         body = excluded.body, price = excluded.price, was = excluded.was,
         image = excluded.image, video = excluded.video, image_label = excluded.image_label,
         category = excluded.category, featured = excluded.featured,
         details = excluded.details, sort_order = excluded.sort_order, updated_at = now()`,
      [slugFor(p), p.tag, p.tagClass, p.title, p.body, p.price, p.was, p.image, p.video,
       p.imageLabel, p.category, !!p.featured, p.details ?? [], i + 1]
    );
  }

  // Строки, которых больше нет в коде (старые «акции» из первого сида), гасим,
  // а не удаляем — на них могут ссылаться внешние ссылки и статистика.
  const { rowCount } = await c.query(
    `update promos set is_active = false, updated_at = now()
     where not (slug = any($1)) and is_active`,
    [slugs]
  );

  for (const [i, r] of ROSE_PRICES.entries()) {
    await c.query(
      `insert into rose_prices (count_label, price_40, price_70, sort_order)
       values ($1,$2,$3,$4)
       on conflict (count_label) do update set
         price_40 = excluded.price_40, price_70 = excluded.price_70,
         sort_order = excluded.sort_order`,
      [r.count, r.p40, r.p70, i + 1]
    );
  }

  await c.query('commit');
  console.log(`Залито товаров: ${PROMOS.length}, погашено старых: ${rowCount}, прайс-строк: ${ROSE_PRICES.length}`);
} catch (e) {
  await c.query('rollback');
  throw e;
} finally {
  await c.end();
}

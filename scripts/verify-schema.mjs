import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const url = new URL(process.env.POSTGRES_URL_NON_POOLING);
url.searchParams.delete('sslmode');
const client = new Client({ connectionString: url.toString(), ssl: { rejectUnauthorized: false } });

await client.connect();
try {
  const tables = await client.query(`select tablename from pg_tables where schemaname='public' order by 1`);
  console.log('tables:', tables.rows.map((r) => r.tablename).join(', '));
  const f = await client.query('select slug, name from filials order by sort_order');
  console.log('filials:', f.rows);
  const p = await client.query('select count(*) from promos');
  console.log('promos count:', p.rows[0].count);
  const rp = await client.query('select count(*) from rose_prices');
  console.log('rose_prices count:', rp.rows[0].count);
} finally {
  await client.end();
}

import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Год, неизменяемо. Файлы в public/ по умолчанию отдавались с max-age=0, то есть
// браузер перепроверял пятимегабайтный ролик при каждом заходе.
//
// ВАЖНО: при таком заголовке заменять существующий файл новым содержимым нельзя —
// у вернувшихся посетителей год будет висеть старая версия. Меняете картинку или
// ролик — кладите под НОВЫМ именем и правьте ссылку.
const IMMUTABLE = 'public, max-age=31536000, immutable';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      { source: '/videos/:path*', headers: [{ key: 'Cache-Control', value: IMMUTABLE }] },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: IMMUTABLE }] },
      { source: '/favicon.svg', headers: [{ key: 'Cache-Control', value: IMMUTABLE }] },
    ];
  },
  async redirects() {
    // Страницы про свадьбы и корпоратив были в проде и могли попасть в индекс.
    // Услуги не подтверждены владельцем, страницы сняты — уводим на каталог 301-м,
    // чтобы не отдавать 404 и не терять уже набранный вес ссылок.
    return [
      { source: '/svadby', destination: '/katalog', permanent: true },
      { source: '/korporativnym-klientam', destination: '/katalog', permanent: true },
    ];
  },
};

export default nextConfig;

import { BRAND_FULL, SITE_URL } from '../data/content';

// Next.js склеивает метаданные страницы с корневыми ПОВЕРХНОСТНО: если страница
// объявила свой openGraph, он целиком заменяет корневой — вместе с type, locale,
// siteName и картинкой. Из-за этого у /katalog, /dostavka, /o-nas и остальных
// пропадало og:image, и ссылка, отправленная в WhatsApp, приходила без превью.
//
// Поэтому openGraph для страниц собирается только через этот помощник.
export function openGraph({ title, description, path = '', images }) {
  return {
    type: 'website',
    locale: 'ru_RU',
    siteName: BRAND_FULL,
    url: `${SITE_URL}${path}`,
    title,
    description,
    images: images ?? [{ url: '/opengraph-image', width: 1200, height: 630, alt: BRAND_FULL }],
  };
}

// Описание для поиска: Google обрезает примерно на 160 символах, всё сверх этого
// просто не показывается. Обрезаем по границе слова, а не посередине.
export function clampDescription(text, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).replace(/[.,;:—–-]$/, '')}…`;
}

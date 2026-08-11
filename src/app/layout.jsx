import './globals.css';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { displayFont, bodyFont } from './fonts';
import {
  BRANCHES,
  BRAND_FULL,
  INSTAGRAM_HREF,
  MAP_HREF,
  PHONE_HREF,
  SITE_URL,
} from '../data/content';

const OPENING_HOURS = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
};

// Один узел Florist на каждый филиал — а не один узел с одним адресом на оба
// магазина. Координаты и район кладём, только если они есть (у Лермонтова, 30
// карточки в 2ГИС пока нет — выдумывать geo нельзя, неверная точка отправит
// клиента не туда).
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': BRANCHES.map((branch) => ({
    '@type': 'Florist',
    '@id': `${SITE_URL}/#${branch.id}`,
    name: BRAND_FULL,
    alternateName: 'Азалия Фловерс Тво',
    description:
      'Цветочный магазин в Бишкеке: розы поштучно, пионы, авторские букеты и композиции. Работаем круглосуточно, доставка по городу в любое время суток.',
    telephone: PHONE_HREF.replace('tel:', ''),
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    priceRange: '1500–18000 KGS',
    currenciesAccepted: 'KGS',
    paymentAccepted: 'Наличные, банковский перевод, карта',
    sameAs: [INSTAGRAM_HREF, MAP_HREF],
    ...(branch.mapHref && { hasMap: branch.mapHref }),
    ...(branch.lat && branch.lng && {
      geo: { '@type': 'GeoCoordinates', latitude: branch.lat, longitude: branch.lng },
    }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.title,
      addressLocality: 'Бишкек',
      ...(branch.district && { addressRegion: branch.district }),
      addressCountry: 'KG',
    },
    areaServed: { '@type': 'City', name: 'Бишкек' },
    openingHoursSpecification: OPENING_HOURS,
  })),
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_FULL} — цветы в Бишкеке с доставкой 24/7`,
    template: `%s · ${BRAND_FULL}`,
  },
  description:
    'AZALIYA flowers two — живые букеты в Бишкеке. Розы поштучно, пионы, авторские композиции. Работаем круглосуточно, доставка по городу от 40 минут.',
  keywords: [
    'цветы Бишкек',
    'доставка цветов Бишкек',
    'букет Бишкек',
    'розы Бишкек',
    'пионы Бишкек',
    'цветы круглосуточно Бишкек',
    'azaliya flowers two',
  ],
  applicationName: BRAND_FULL,
  authors: [{ name: BRAND_FULL }],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: BRAND_FULL,
    url: SITE_URL,
    title: `${BRAND_FULL} — цветы в Бишкеке с доставкой 24/7`,
    description:
      'Живые букеты в Бишкеке круглосуточно. Розы поштучно, пионы, авторские композиции. Доставка от 40 минут.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_FULL} — цветы в Бишкеке`,
    description: 'Живые букеты круглосуточно, доставка по Бишкеку от 40 минут.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/favicon.svg',
  },
};

// Цвет адресной строки в мобильных браузерах — берём фирменный винный.
export const viewport = {
  themeColor: '#8c2c4e',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <head>
        {/* Критический минимум для заставки — встроен в документ, а не в общий
            файл стилей. На проде замерено: первые ~150 мс внешний CSS ещё едет,
            и заставка висела неоформленным блоком, из-за чего сайт под ней успевал
            мелькнуть. Здесь только заливка и перекрытие; градиент и анимации
            приезжают следом из globals.css и рисуются поверх. */}
        <style
          dangerouslySetInnerHTML={{
            __html: '.intro{position:fixed;inset:0;z-index:999;pointer-events:none;overflow:hidden;background:#32101c}',
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NavBar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}

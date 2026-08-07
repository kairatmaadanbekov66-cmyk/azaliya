import Link from 'next/link';
import PageHero from '../../components/PageHero';
import KatalogClient from '../../components/KatalogClient';
import Reveal from '../../components/Reveal';
import { BRAND_FULL, SITE_URL } from '../../data/content';
import { openGraph } from '../../lib/seo';
import { getPromos, getRosePrices } from '../../lib/catalog';
import { slugFor } from '../../lib/slug';

export const metadata = {
  title: 'Каталог букетов и цены на розы в Бишкеке',
  description:
    'Каталог AZALIYA flowers two: розы поштучно от 25 до 501 штуки, пионы, сезонные цветы, шляпные коробки и подарочные наборы. Цены на розы — в таблице.',
  alternates: { canonical: '/katalog' },
  openGraph: openGraph({
    title: `Каталог букетов · ${BRAND_FULL}`,
    description: 'Розы поштучно, пионы, композиции и подарочные наборы в Бишкеке.',
    path: '/katalog',
  }),
};

const OCCASION_LINKS = [
  { href: '/8-marta', label: 'Букеты на 8 марта' },
  { href: '/dostavka', label: 'Доставка и оплата' },
];

export default async function KatalogPage() {
  const [promos, rosePrices] = await Promise.all([getPromos(), getRosePrices()]);

  // ItemList по всему каталогу — помогает поиску увидеть страницу как каталог,
  // а не как одну статью с картинками.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Каталог букетов ${BRAND_FULL}`,
    numberOfItems: promos.length,
    itemListElement: promos.map((promo, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: promo.title,
      url: `${SITE_URL}/katalog/${slugFor(promo)}`,
    })),
  };

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker="Каталог"
        title="Каталог букетов и цены на розы"
        lead={`${promos.length} позиций: монобукеты роз от 25 до 501 штуки, пионы, сезонные цветы, композиции в фирменных шляпных коробках и корзинах, подарочные наборы с игрушкой, шарами или сладостями. Наличие и точную цену уточняйте у флориста — состав зависит от сегодняшней поставки.`}
        breadcrumb={[{ label: 'Каталог', href: '/katalog' }]}
      />

      <KatalogClient items={promos} rosePrices={rosePrices} />

      <div className="wrap" style={{ paddingBottom: 'calc(2 * var(--leading))' }}>
        <Reveal as="h2" className="section-title" style={{ fontSize: 24 }}>
          Сколько стоят розы поштучно
        </Reveal>
        <p className="section-lead">
          Цена зависит от количества и длины стебля. 40 см — компактный букет для стола,
          70 см — то, что производит впечатление при вручении.
        </p>
        <Reveal className="info-table" delay={60}>
          <table>
            <thead>
              <tr>
                <th>Количество</th>
                <th>40 см</th>
                <th>70 см</th>
              </tr>
            </thead>
            <tbody>
              {rosePrices.map((row) => (
                <tr key={row.count}>
                  <td>{row.count}</td>
                  <td>{row.p40 ?? '—'}</td>
                  <td>{row.p70 ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="occasion-links" style={{ marginTop: 'calc(1.5 * var(--leading))' }}>
          {OCCASION_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="occasion-link">
              {link.label} →
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import PosterVideo from '../../../components/PosterVideo';
import ProductActions from '../../../components/ProductActions';
import RelatedProducts from '../../../components/RelatedProducts';
import { slugFor } from '../../../lib/slug';
import { BRAND_FULL, CATEGORIES, MAIN_BRANCH, SITE_URL } from '../../../data/content';
import { getPromo, getPromos } from '../../../lib/catalog';
import { clampDescription, openGraph } from '../../../lib/seo';

export async function generateStaticParams() {
  const promos = await getPromos();
  return promos.map((promo) => ({ slug: slugFor(promo) }));
}

function parsePrice(priceStr) {
  const match = priceStr?.match(/[\d\s]+(?=\s*сом)/);
  if (!match) return null;
  return parseInt(match[0].replace(/\s/g, ''), 10);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const promo = await getPromo(slug);
  if (!promo) return {};

  const description = clampDescription(
    `${promo.body} Доставка по Бишкеку круглосуточно, самовывоз на ${MAIN_BRANCH.titleIn}.`
  );

  return {
    title: `${promo.title} — купить в Бишкеке`,
    description,
    alternates: { canonical: `/katalog/${slug}` },
    openGraph: openGraph({
      title: `${promo.title} · ${BRAND_FULL}`,
      description,
      path: `/katalog/${slug}`,
      images: promo.image ? [{ url: promo.image, alt: promo.imageLabel }] : undefined,
    }),
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const promo = await getPromo(slug);
  if (!promo) notFound();

  const categoryLabel = CATEGORIES.find((c) => c.key === promo.category)?.label;
  const all = await getPromos();
  const related = all.filter((p) => p.category === promo.category && p.id !== promo.id).slice(0, 3);
  const numericPrice = parsePrice(promo.price);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: promo.title,
    description: promo.body,
    category: categoryLabel,
    brand: { '@type': 'Brand', name: BRAND_FULL },
    ...(promo.image && { image: `${SITE_URL}${promo.image}` }),
    ...(numericPrice && {
      offers: {
        '@type': 'Offer',
        price: numericPrice,
        priceCurrency: 'KGS',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/katalog/${slug}`,
        seller: { '@type': 'Florist', name: BRAND_FULL },
      },
    }),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Каталог', item: `${SITE_URL}/katalog` },
      { '@type': 'ListItem', position: 3, name: promo.title, item: `${SITE_URL}/katalog/${slug}` },
    ],
  };

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="wrap" style={{ paddingTop: 'calc(1.5 * var(--leading))', paddingBottom: 'calc(2 * var(--leading))' }}>
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span className="crumbs-sep" aria-hidden="true">/</span>
          <Link href="/katalog">Каталог</Link>
          <span className="crumbs-sep" aria-hidden="true">/</span>
          <span aria-current="page">{promo.title}</span>
        </nav>

        <div className="product-hero" style={{ marginTop: 'var(--leading)' }}>
          <figure className="product-hero-media">
            {promo.image ? (
              <PosterVideo
                src={promo.video}
                poster={promo.image}
                alt={promo.imageLabel}
                sizes="(max-width: 860px) 92vw, 42vw"
                priority
              />
            ) : (
              <ImagePlaceholder label={promo.imageLabel} category={promo.category} style={{ aspectRatio: '4 / 5', height: '100%' }} />
            )}
          </figure>
          <div>
            <span className={`tag ${promo.tagClass}`}>{promo.tag}</span>
            {categoryLabel && <span className="kicker" style={{ marginTop: 10 }}>{categoryLabel}</span>}
            <h1 className="section-title" style={{ marginTop: 6 }}>{promo.title}</h1>
            <p className="sub" style={{ marginTop: 'var(--half)' }}>{promo.body}</p>
            <p className="promo-price" style={{ marginTop: 'var(--half)' }}>{promo.price}</p>

            {promo.details?.length > 0 && (
              <ul className="product-details">
                {promo.details.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <ProductActions title={promo.title} />

            <p className="card-body" style={{ marginTop: 'var(--half)' }}>
              Доставим по Бишкеку в любое время суток — обычно 40–60 минут. Стоимость
              доставки флорист назовёт при заказе. Забрать самим можно на {MAIN_BRANCH.titleIn}.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && <RelatedProducts items={related} />}
    </div>
  );
}

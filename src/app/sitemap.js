import { SITE_URL } from '../data/content';
import { getPromos } from '../lib/catalog';
import { slugFor } from '../lib/slug';

const PAGE_PRIORITY = {
  '': 1,
  '/katalog': 0.9,
  '/dostavka': 0.8,
  '/8-marta': 0.7,
  '/o-nas': 0.6,
  '/vakansii': 0.5,
};

export default async function sitemap() {
  const promos = await getPromos();
  const lastModified = new Date();

  const pages = Object.keys(PAGE_PRIORITY).map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === '' || route === '/katalog' ? 'daily' : 'weekly',
    priority: PAGE_PRIORITY[route],
  }));

  const products = promos.map((promo) => ({
    url: `${SITE_URL}/katalog/${slugFor(promo)}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: promo.featured ? 0.6 : 0.5,
  }));

  return [...pages, ...products];
}

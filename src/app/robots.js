import { SITE_URL } from '../data/content';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Админка не должна попадать в индекс — страницы всё равно за авторизацией,
      // но незачем светить их в выдаче.
      disallow: ['/admin', '/admin/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

import Link from 'next/link';
import Reveal from './Reveal';
import { SITE_URL } from '../data/content';

// Шапка второстепенной страницы: хлебные крошки (видимые + разметка), H1 и лид.
// Один компонент на все страницы, чтобы структура заголовков не разъезжалась.
export default function PageHero({ kicker, title, lead, breadcrumb, children }) {
  const trail = [{ label: 'Главная', href: '/' }, ...(breadcrumb ?? [])];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="page-hero">
        <nav className="crumbs" aria-label="Хлебные крошки">
          {trail.map((item, i) => (
            <span key={item.href}>
              {i > 0 && <span className="crumbs-sep" aria-hidden="true">/</span>}
              {i === trail.length - 1 ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </span>
          ))}
        </nav>
        <Reveal as="span" className="kicker">{kicker}</Reveal>
        <Reveal as="h1" className="page-hero-title" delay={60}>{title}</Reveal>
        {lead && <Reveal as="p" className="page-hero-lead" delay={90}>{lead}</Reveal>}
        {children}
      </header>
    </div>
  );
}

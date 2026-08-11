'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandMark from './BrandMark';
import {
  BRANCHES,
  BRAND_FULL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from '../data/content';

const LINK_GROUPS = [
  {
    title: 'Каталог',
    links: [
      { href: '/katalog', label: 'Все букеты' },
      { href: '/katalog/51-roses', label: 'Розы поштучно' },
      { href: '/katalog/peonies', label: 'Пионы' },
      { href: '/katalog/hatbox', label: 'Шляпные коробки' },
      { href: '/katalog/balloons-combo', label: 'Букеты с шарами' },
    ],
  },
  {
    title: 'Поводы',
    links: [
      { href: '/8-marta', label: 'На 8 марта' },
      { href: '/katalog/birthday', label: 'День рождения' },
      { href: '/katalog/newborn', label: 'На выписку' },
    ],
  },
  {
    title: 'О компании',
    links: [
      { href: '/o-nas', label: 'О нас' },
      { href: '/dostavka', label: 'Доставка и оплата' },
      { href: '/vakansii', label: 'Вакансии' },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <div className="wrap">
      <footer className="site-footer">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link href="/" aria-label={BRAND_FULL}>
              <BrandMark size="lg" />
            </Link>
            <p className="site-footer-blurb">
              Цветочный магазин в Бишкеке. Собираем букеты руками круглосуточно
              и возим по городу в любое время суток.
            </p>
            <a className="site-footer-phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            {BRANCHES.map((branch) => (
              <p key={branch.id} className="site-footer-address">
                {branch.title} · {branch.address}
              </p>
            ))}
            <div className="site-footer-socials">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={INSTAGRAM_HREF} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a>
            </div>
          </div>

          <div className="site-footer-grid">
            {LINK_GROUPS.map((group) => (
              <div key={group.title} className="site-footer-group">
                <span className="site-footer-title">{group.title}</span>
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href}>{link.label}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="site-footer-note">
          {BRAND_FULL} — цветы в Бишкеке · {BRANCHES.map((b) => b.title).join(' и ')} · работаем 24/7
        </p>
      </footer>
    </div>
  );
}

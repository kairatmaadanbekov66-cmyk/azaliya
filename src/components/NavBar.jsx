'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/content';
import { logLead } from '../lib/logLead';

const LINKS = [
  { href: '/katalog', label: 'Каталог' },
  { href: '/dostavka', label: 'Доставка' },
  { href: '/o-nas', label: 'О нас' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Закрываем меню при переходе — иначе оно останется поверх новой страницы.
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  if (pathname?.startsWith('/admin')) return null;


  return (
    <>
      <nav className="nav">
        <Link href="/" className="nav-brand">
          <BrandMark />
        </Link>

        <div className="nav-links">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className="nav-link"
              >
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <a
          href={PHONE_HREF}
          className="btn btn-primary nav-call"
          onClick={() => logLead({ channel: 'call' })}
        >
          <Phone aria-hidden="true" className="nav-call-icon" />
          <span className="nav-call-label">Позвонить</span>
        </a>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="nav-drawer-link">
                {link.label}
              </Link>
            ))}
            <Link href="/vakansii" className="nav-drawer-link">Вакансии</Link>
            <div className="nav-drawer-actions">
              <a
                href={PHONE_HREF}
                className="btn btn-primary btn-block"
                onClick={() => logLead({ channel: 'call' })}
              >
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_HREF}
                className="btn btn-ghost btn-block"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logLead({ channel: 'whatsapp' })}
              >
                Написать в WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

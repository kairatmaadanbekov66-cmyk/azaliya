'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminNav({ isOwner }) {
  const pathname = usePathname();

  const links = [
    { href: '/admin/leads', label: 'Заявки' },
    { href: '/admin/vyruchka', label: 'Выручка' },
    { href: '/admin/smeny', label: 'Смены' },
    ...(isOwner
      ? [
          { href: '/admin/filialy', label: 'Филиалы' },
          { href: '/admin/tseny', label: 'Цены и акции' },
        ]
      : []),
  ];

  return (
    <nav style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              color: active ? '#fff' : 'var(--color-accent-700)',
              background: active ? 'var(--color-accent-600)' : 'transparent',
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

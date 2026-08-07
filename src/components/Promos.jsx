'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import ImagePlaceholder from './ImagePlaceholder';
import Reveal from './Reveal';
import { useLazyVideo } from '../hooks/useInViewVideo';
import { CATEGORIES } from '../data/content';
import { slugFor } from '../lib/slug';

function PromoCard({ promo, onOrder, delay }) {
  const { holderRef, videoRef, mounted } = useLazyVideo();
  const slug = slugFor(promo);

  return (
    <Reveal className="promo-card card" delay={delay}>
      <Link href={`/katalog/${slug}`} className="promo-figure-link">
        <figure className="promo-figure" ref={holderRef}>
          <span className={`promo-badge ${promo.tagClass}`}>{promo.tag}</span>
          {promo.video ? (
            mounted ? (
              <video
                ref={videoRef}
                className="promo-media"
                src={promo.video}
                poster={promo.image}
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <Image
                className="promo-media"
                src={promo.image}
                alt={promo.imageLabel}
                fill
                sizes="(max-width: 720px) 92vw, (max-width: 1108px) 46vw, 30vw"
                style={{ objectFit: 'cover' }}
              />
            )
          ) : promo.image ? (
            <Image
              className="promo-media"
              src={promo.image}
              alt={promo.imageLabel}
              fill
              sizes="(max-width: 720px) 92vw, (max-width: 1108px) 46vw, 30vw"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <ImagePlaceholder label={promo.imageLabel} category={promo.category} style={{ aspectRatio: '3 / 4' }} />
          )}
        </figure>
      </Link>
      <Link href={`/katalog/${slug}`} className="promo-title-link">
        <h3 className="card-title">{promo.title}</h3>
      </Link>
      <p className="card-body">{promo.body}</p>
      <p className="promo-price">
        {promo.price}
        {promo.was && <span className="was">{promo.was}</span>}
      </p>
      <button
        type="button"
        className="btn btn-primary promo-order-btn"
        onClick={() => onOrder(promo.title)}
      >
        Заказать
      </button>
    </Reveal>
  );
}

export default function Promos({
  onOrder,
  items = [],
  rosePrices = [],
  showFilter = false,
  kicker = 'Стоит увидеть вживую',
  title = 'Букеты, ради которых стоит выйти из дома',
  showPriceTable = true,
  seeAllHref,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const visible = showFilter && activeCategory !== 'all'
    ? items.filter((p) => p.category === activeCategory)
    : items;

  return (
    <div className="wrap">
      <section className="promos" id="promos">
        <Reveal as="span" className="kicker">{kicker}</Reveal>
        <div className="promos-heading-row">
          <Reveal as="h2" className="section-title" delay={60}>
            {title}
          </Reveal>
          {seeAllHref && (
            <Reveal delay={80}>
              <Link href={seeAllHref} className="btn btn-ghost">Весь каталог</Link>
            </Reveal>
          )}
        </div>

        {showFilter && (
          <Reveal className="category-filter" delay={70}>
            {[{ key: 'all', label: 'Всё' }, ...CATEGORIES].map((c) => (
              <button
                key={c.key}
                type="button"
                className={`chip ${activeCategory === c.key ? 'chip-active' : ''}`}
                onClick={() => setActiveCategory(c.key)}
              >
                {activeCategory === c.key && (
                  <motion.span
                    layoutId="chip-bg"
                    className="chip-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="chip-label">{c.label}</span>
              </button>
            ))}
          </Reveal>
        )}

        <motion.div layout className="promo-grid">
          <AnimatePresence initial={false}>
            {visible.map((promo, i) => (
              <motion.div
                key={promo.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <PromoCard promo={promo} onOrder={onOrder} delay={(i % 6) * 90} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {showPriceTable && (
          <Reveal className="rose-price-table">
            <h3 className="card-title">Розы поштучно</h3>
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
        )}

        <p className="promo-note">
          Доставка по Бишкеку — бесплатно при заказе от 3 000 сом. Сезон
          меняет и цветы, и цену, поэтому наличие и стоимость лучше уточнить
          у флориста по телефону перед заказом.
        </p>
      </section>
    </div>
  );
}

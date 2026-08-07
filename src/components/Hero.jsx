'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import PosterVideo from './PosterVideo';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  BRAND_FULL,
  MAIN_BRANCH,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from '../data/content';
import { logLead } from '../lib/logLead';

const REEL = [
  { src: '/videos/roses-51-v2.mp4', poster: '/images/promos/roses-51.jpg', label: '51 роза' },
  { src: '/videos/ig-roses-101.mp4', poster: '/images/promos/ig-roses-101.jpg', label: '101 роза' },
  { src: '/videos/ig-basket-201.mp4', poster: '/images/promos/ig-basket-201.jpg', label: '201 роза' },
  { src: '/videos/ig-peonies.mp4', poster: '/images/promos/ig-peonies.jpg', label: 'Пионы' },
  { src: '/videos/ig-hatbox.mp4', poster: '/images/promos/ig-hatbox.jpg', label: 'Коробка' },
  { src: '/videos/ig-lilac.mp4', poster: '/images/promos/ig-lilac.jpg', label: 'Сирень' },
];

const FACTS = [
  { value: '24/7', label: 'без выходных' },
  { value: '40–60', label: 'минут доставка' },
  { value: '0 сом', label: 'доставка от 3 000' },
  { value: '501', label: 'роза — макс. заказ' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  // Сюжет сменяется сам, но клик и наведение перебивают автосмену.
  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setActive((i) => (i + 1) % REEL.length), 8000);
    return () => clearInterval(t);
  }, [reduceMotion, active]);

  const current = REEL[active];

  return (
    <section className="hero-split" ref={sectionRef}>
      <div className="hero-split-copy">
        <div className="hero-split-inner">
          <p className="hero-label">
            <span>Цветочный магазин в Бишкеке</span>
            <span>{MAIN_BRANCH.title} — круглосуточно</span>
          </p>

          <h1 className="hero-display">
            <span className="line">Цветы, которые</span>
            <span className="line">не просят повода.</span>
          </h1>

          <p className="hero-sub">
            {BRAND_FULL} — живые букеты, которые собирают руками, а не по шаблону.
            Магазин на {MAIN_BRANCH.titleIn} работает круглосуточно: приходите хоть
            среди ночи, курьер поедет тогда же.
          </p>

          <div className="hero-actions">
            <a href={PHONE_HREF} className="btn btn-primary" onClick={() => logLead({ channel: 'call' })}>
              {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_HREF}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logLead({ channel: 'whatsapp' })}
            >
              <MessageCircle aria-hidden="true" style={{ width: 16, height: 16 }} />
              Написать в WhatsApp
            </a>
          </div>

          <dl className="hero-facts">
            {FACTS.map((fact) => (
              <div className="hero-fact" key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <motion.div className="hero-split-media" style={{ y: mediaY }}>
        <div className="hero-frame">
          <PosterVideo
            key={current.src}
            src={current.src}
            poster={current.poster}
            alt={current.label}
            sizes="(max-width: 900px) 92vw, 430px"
            priority
          />
        </div>

        <div className="hero-thumbs" role="tablist" aria-label="Наши работы">
          {REEL.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={item.label}
              className={`hero-thumb ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <Image src={item.poster} alt="" width={120} height={120} />
            </button>
          ))}
        </div>

        <Link href="/katalog" className="hero-catalog-link">Смотреть весь каталог →</Link>
      </motion.div>
    </section>
  );
}

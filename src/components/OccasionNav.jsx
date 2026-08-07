import Link from 'next/link';
import Reveal from './Reveal';
import { OCCASIONS } from '../data/content';

export default function OccasionNav() {
  return (
    <div className="wrap">
      <section className="occasions" id="povody">
        <Reveal as="span" className="kicker">Выбрать по поводу</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          Не знаете, что взять — начните с повода
        </Reveal>
        <div className="occasions-row">
          {OCCASIONS.map((item, i) => (
            <Reveal key={item.id} delay={i * 50}>
              <Link href={item.href} className="occasion-chip">
                {item.label}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Clock4, Flower2 } from 'lucide-react';
import { useBishkekClock } from '../hooks/useBishkekClock';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';

export default function Header() {
  const time = useBishkekClock();

  return (
    <div className="masthead">
      <div className="petal-field">
        {Array.from({ length: 7 }).map((_, i) => (
          <div className="petal" key={i} />
        ))}
      </div>
      <nav className="nav">
        <span className="nav-brand"><Flower2 aria-hidden="true" size={20} /> AZALIYA</span>
        <a href="#promos" aria-current="location">Акции</a>
        <a href="#contacts">Филиалы</a>
        <a href="#vacancy">Вакансия</a>
        <a href={PHONE_HREF} className="btn btn-primary">Позвонить</a>
      </nav>
      <div className="wrap">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="display">
                <span className="line">Цветы, от которых</span>{' '}
                <span className="line">кружится голова.</span>
              </h1>
              <p className="sub">
                AZALIYA — живые букеты в Бишкеке, собранные с чувством. Два филиала —
                на Лермонтова, 6 и на Московской, 163 — работают круглосуточно,
                чтобы страсть не ждала до утра.
              </p>
              <div className="row">
                <a href={PHONE_HREF} className="btn btn-primary">{PHONE_DISPLAY}</a>
                <a href="#promos" className="btn btn-ghost">Смотреть акции</a>
              </div>
              <div className="clock-badge">
                <Clock4 aria-hidden="true" />
                Сейчас в Бишкеке <b>{time}</b> · принимаем заказ
              </div>
            </div>
            <div className="hero-media">
              <video
                src="/videos/roses-51.mp4"
                poster="/images/promos/roses-51.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

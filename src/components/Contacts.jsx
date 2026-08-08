import { Clock4, MapPin, MessageCircle, MoonStar } from 'lucide-react';
import Reveal from './Reveal';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_HREF,
  MAIN_BRANCH,
  MAP_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from '../data/content';

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Contacts() {
  return (
    <div className="wrap">
      <section className="contacts" id="contacts">
        <Reveal as="span" className="kicker">Свяжитесь с нами</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>Одно слово — и мы уже едем</Reveal>

        <div className="contacts-layout">
          <Reveal className="branch-card card branch-card--main">
            <span className="tag tag-accent">{MAIN_BRANCH.tag}</span>
            <h3 className="card-title">{MAIN_BRANCH.title}</h3>
            <p className="row-icon">
              <MapPin aria-hidden="true" />
              <span className="card-body">{MAIN_BRANCH.address}</span>
            </p>
            <p className="row-icon">
              <Clock4 aria-hidden="true" />
              <span className="card-body">{MAIN_BRANCH.hours}</span>
            </p>
            <p className="row-icon">
              <MapPin aria-hidden="true" style={{ visibility: 'hidden' }} />
              <a className="inline-link" href={MAP_HREF} target="_blank" rel="noopener noreferrer">
                Посмотреть на карте 2ГИС →
              </a>
            </p>
            <p className="card-body branch-card-note">
              Здесь же можно забрать заказ самовывозом в любое время суток —
              просто предупредите, к какому часу собрать букет.
            </p>
          </Reveal>

          <Reveal className="phone-block" delay={90}>
            <span className="kicker" style={{ marginBottom: 4 }}>Телефон для заказа</span>
            <a className="phone-link" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <p className="card-body" style={{ marginTop: 6 }}>
              Тот же номер в WhatsApp — можно сразу прислать фото или голосовое
              с описанием, что нужно.
            </p>
            <div className="socials">
              <a href={WHATSAPP_HREF} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
              </a>
              <a href={INSTAGRAM_HREF} aria-label={`Instagram ${INSTAGRAM_HANDLE}`} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
              </a>
            </div>
            <p className="card-body">
              Свежие работы выкладываем в Instagram — {INSTAGRAM_HANDLE}.
            </p>
          </Reveal>
        </div>

        <Reveal className="always-on" delay={160}>
          <MoonStar aria-hidden="true" />
          <p>
            Работаем 24/7 — без праздников и выходных. Позвоните хоть в три
            часа ночи: флорист ответит и соберёт заказ.
          </p>
        </Reveal>
      </section>
    </div>
  );
}

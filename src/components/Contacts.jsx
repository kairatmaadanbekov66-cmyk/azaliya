import { MessageCircle, AtSign, Send, MoonStar } from 'lucide-react';
import Reveal from './Reveal';
import { BRANCHES, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function Contacts() {
  return (
    <div className="wrap">
      <section className="contacts" id="contacts">
        <Reveal as="span" className="kicker">Свяжитесь с нами</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>Одно слово — и мы уже едем</Reveal>
        <div className="contacts-grid">
          {BRANCHES.map((branch, i) => (
            <Reveal className="branch-card card" key={branch.id} delay={i * 90}>
              <span className="tag tag-accent">{branch.tag}</span>
              <h3 className="card-title">{branch.title}</h3>
              <p className="row-icon">
                <span className="card-body">{branch.address}</span>
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="phone-block" delay={120}>
          <span className="kicker" style={{ marginBottom: 4 }}>Телефон для заказа</span>
          <a className="phone-link" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <div className="socials">
            <a href={WHATSAPP_HREF} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
            </a>
            <a href="#" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <AtSign aria-hidden="true" />
            </a>
            <a href="#" aria-label="Telegram" target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <Reveal className="always-on" delay={160}>
          <MoonStar aria-hidden="true" />
          <p>
            Работаем 24/7 — без праздников и выходных. Отвечаем в любое время
            суток: позвоните хоть в три часа ночи, флорист возьмёт трубку.
          </p>
        </Reveal>
      </section>
    </div>
  );
}

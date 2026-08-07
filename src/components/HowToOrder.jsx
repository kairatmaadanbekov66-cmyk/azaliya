import Reveal from './Reveal';
import { ORDER_STEPS, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function HowToOrder() {
  return (
    <div className="wrap">
      <section className="steps" id="kak-zakazat">
        <Reveal as="span" className="kicker">Как заказать</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          Четыре шага — и букет едет
        </Reveal>
        <p className="section-lead">
          Формы заказа на сайте нет специально: живой флорист в переписке подберёт
          состав быстрее и точнее, чем любая анкета.
        </p>
        <ol className="steps-list">
          {ORDER_STEPS.map((step, i) => (
            <Reveal as="li" className="step-card" key={step.id} delay={i * 80}>
              <span className="step-num">{i + 1}</span>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-body">{step.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="steps-actions" delay={120}>
          <a href={WHATSAPP_HREF} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Написать в WhatsApp
          </a>
          <a href={PHONE_HREF} className="btn btn-ghost">{PHONE_DISPLAY}</a>
        </Reveal>
      </section>
    </div>
  );
}

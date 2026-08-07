import Reveal from './Reveal';
import { DELIVERY_FACTS } from '../data/content';

export default function DeliveryInfo({
  kicker = 'Доставка и оплата',
  title = 'Как мы возим по Бишкеку',
}) {
  return (
    <div className="wrap">
      <section className="delivery" id="dostavka">
        <Reveal as="span" className="kicker">{kicker}</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>{title}</Reveal>
        <div className="delivery-grid">
          {DELIVERY_FACTS.map((fact, i) => (
            <Reveal className="delivery-card" key={fact.id} delay={i * 60}>
              <h3 className="card-title">{fact.title}</h3>
              <p className="card-body">{fact.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

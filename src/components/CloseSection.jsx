import OrderForm from './OrderForm';
import Reveal from './Reveal';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function CloseSection({ presetProduct }) {
  return (
    <div className="wrap">
      <section className="close" id="order">
        <Reveal className="close-panel">
          <h3>Закажите букет прямо сейчас</h3>
          <p className="sub">
            Два филиала, круглосуточная сборка и доставка по Бишкеку. Оставьте
            заявку — мы свяжемся с вами в течение нескольких минут.
          </p>
          <div className="order-layout">
            <OrderForm presetProduct={presetProduct} />
            <div className="order-alt">
              <span className="kicker">Или напрямую</span>
              <div className="close-actions">
                <a href={PHONE_HREF} className="btn btn-primary">
                  Позвонить: {PHONE_DISPLAY}
                </a>
                <a href={WHATSAPP_HREF} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  Написать в WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

'use client';

import Reveal from './Reveal';
import { BRANCH_TITLES_AND, PHONE_DISPLAY, PHONE_HREF, buildWhatsAppOrderHref } from '../data/content';
import { logLead } from '../lib/logLead';

export default function CloseSection({ presetProduct }) {
  const whatsappHref = buildWhatsAppOrderHref(presetProduct);

  return (
    <div className="wrap">
      <section className="close" id="order">
        <Reveal className="close-panel">
          <span className="kicker">Финальный шаг</span>
          <h3>Осталось написать нам — букет уже придумываем</h3>
          <p className="sub">
            Магазины на {BRANCH_TITLES_AND} и доставка по Бишкеку в любое время
            суток. Напишите в WhatsApp или позвоните — ответим за несколько минут.
          </p>
          {presetProduct && (
            <p className="close-selected">
              Вы выбрали: <b>{presetProduct}</b>
            </p>
          )}
          <div className="close-actions">
            <a
              href={PHONE_HREF}
              className="btn btn-primary"
              onClick={() => logLead({ channel: 'call', product: presetProduct })}
            >
              Позвонить: {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappHref}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logLead({ channel: 'whatsapp', product: presetProduct })}
            >
              Написать в WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

'use client';

import { PHONE_DISPLAY, PHONE_HREF, buildWhatsAppOrderHref } from '../data/content';
import { logLead } from '../lib/logLead';

export default function ProductActions({ title }) {
  return (
    <div className="row" style={{ marginTop: 'var(--half)' }}>
      <a
        href={buildWhatsAppOrderHref(title)}
        className="btn btn-primary"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => logLead({ channel: 'whatsapp', product: title })}
      >
        Заказать в WhatsApp
      </a>
      <a href={PHONE_HREF} className="btn btn-ghost" onClick={() => logLead({ channel: 'call', product: title })}>
        {PHONE_DISPLAY}
      </a>
    </div>
  );
}

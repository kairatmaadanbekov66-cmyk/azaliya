'use client';

import Promos from './Promos';
import { buildWhatsAppOrderHref } from '../data/content';
import { logLead } from '../lib/logLead';

export default function CategoryShowcase({ items, kicker, title }) {

  function handleOrder(productTitle) {
    logLead({ channel: 'whatsapp', product: productTitle });
    window.open(buildWhatsAppOrderHref(productTitle), '_blank', 'noopener,noreferrer');
  }

  return (
    <Promos items={items} onOrder={handleOrder} kicker={kicker} title={title} showPriceTable={false} />
  );
}

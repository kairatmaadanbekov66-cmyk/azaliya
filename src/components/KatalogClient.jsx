'use client';

import Promos from './Promos';
import { buildWhatsAppOrderHref } from '../data/content';
import { logLead } from '../lib/logLead';

export default function KatalogClient({ items, rosePrices }) {
  function handleOrder(title) {
    logLead({ channel: 'whatsapp', product: title });
    window.open(buildWhatsAppOrderHref(title), '_blank', 'noopener,noreferrer');
  }

  return (
    <Promos
      onOrder={handleOrder}
      items={items}
      rosePrices={rosePrices}
      showFilter
      kicker="Все позиции"
      title="Букеты и композиции"
      showPriceTable={false}
    />
  );
}

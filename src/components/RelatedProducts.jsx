'use client';

import Promos from './Promos';
import { buildWhatsAppOrderHref } from '../data/content';
import { logLead } from '../lib/logLead';

export default function RelatedProducts({ items }) {
  function handleOrder(title) {
    logLead({ channel: 'whatsapp', product: title });
    window.open(buildWhatsAppOrderHref(title), '_blank', 'noopener,noreferrer');
  }

  return (
    <Promos
      items={items}
      onOrder={handleOrder}
      kicker="Похожее"
      title="Ещё из этой категории"
      showPriceTable={false}
    />
  );
}

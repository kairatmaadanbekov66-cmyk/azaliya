'use client';

import { useState } from 'react';
import Promos from './Promos';
import CloseSection from './CloseSection';
// Обёртка только вокруг связки «карточка → финальный блок»: клик по «Заказать»
// подставляет название букета в CloseSection. Всё, что между ними, приходит
// children'ом и остаётся серверным — в клиентский бандл не попадает.
export default function HomeClient({ featured, children }) {
  const [selectedProduct, setSelectedProduct] = useState('');

  function handleOrder(title) {
    setSelectedProduct(title);
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <Promos
        onOrder={handleOrder}
        items={featured}
        seeAllHref="/katalog"
        showPriceTable={false}
        kicker="Стоит увидеть вживую"
        title="Букеты, ради которых стоит выйти из дома"
      />
      {children}
      <CloseSection presetProduct={selectedProduct} />
    </>
  );
}

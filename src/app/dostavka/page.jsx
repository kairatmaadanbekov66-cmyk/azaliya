import PageHero from '../../components/PageHero';
import DeliveryInfo from '../../components/DeliveryInfo';
import Contacts from '../../components/Contacts';
import Reveal from '../../components/Reveal';
import {
  BRAND_FULL,
  MAIN_BRANCH,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_URL,
  WHATSAPP_HREF,
} from '../../data/content';
import { openGraph } from '../../lib/seo';

export const metadata = {
  title: 'Доставка цветов по Бишкеку и оплата',
  description:
    'Доставка цветов по Бишкеку круглосуточно: обычно 40–60 минут. Самовывоз на Московской, 163. Оплата наличными, переводом или картой.',
  alternates: { canonical: '/dostavka' },
  openGraph: openGraph({
    title: `Доставка цветов по Бишкеку 24/7 · ${BRAND_FULL}`,
    description: 'Возим букеты по Бишкеку в любое время суток. От 40 минут, бесплатно от 3 000 сом, самовывоз на Московской, 163.',
    path: '/dostavka',
  }),
};

const PAYMENT = [
  {
    title: 'Наличными курьеру',
    body: 'Самый частый вариант: получатель или отправитель отдаёт деньги курьеру при вручении. Сдачу курьер везёт с собой.',
  },
  {
    title: 'Переводом',
    body: 'Оптима или МБанк на номер, который пришлёт флорист в WhatsApp. Скриншот перевода — подтверждение заказа.',
  },
  {
    title: 'Картой в магазине',
    body: `Если забираете сами на ${MAIN_BRANCH.titleIn} — можно оплатить картой на месте.`,
  },
  {
    title: 'Предоплата',
    body: 'Нужна только на крупные композиции под заказ — корзины на 201 и 501 розу. На обычные букеты предоплату не просим.',
  },
];

const TIMING = [
  ['Заказ по городу', '40–60 минут от подтверждения'],
  ['Ночная доставка', 'Так же, как днём — 24/7'],
  ['Крупная композиция под заказ', 'От 2 часов, лучше предупредить заранее'],
  ['За пределы Бишкека', 'Считаем по адресу, время назовёт флорист'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Доставка цветов',
  provider: { '@type': 'Florist', name: BRAND_FULL, url: SITE_URL },
  areaServed: { '@type': 'City', name: 'Бишкек' },
  availableChannel: {
    '@type': 'ServiceChannel',
    servicePhone: PHONE_HREF.replace('tel:', ''),
    serviceUrl: `${SITE_URL}/dostavka`,
  },
  hoursAvailable: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  offers: {
    '@type': 'Offer',
    price: 0,
    priceCurrency: 'KGS',
    description: 'Бесплатная доставка по Бишкеку при заказе от 3 000 сом',
  },
};

export default function DostavkaPage() {
  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker="Доставка и оплата"
        title="Доставка цветов по Бишкеку — круглосуточно"
        lead={`Мы возим букеты по всему Бишкеку в любое время суток: и в обед, и в три часа ночи. Обычная доставка занимает 40–60 минут от момента, когда вы подтвердили состав букета. При заказе от 3 000 сом доставка бесплатная. Забрать заказ самим можно на ${MAIN_BRANCH.titleIn} — тоже круглосуточно.`}
        breadcrumb={[{ label: 'Доставка и оплата', href: '/dostavka' }]}
      >
        <div className="row" style={{ marginTop: 'var(--leading)' }}>
          <a href={WHATSAPP_HREF} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Уточнить доставку в WhatsApp
          </a>
          <a href={PHONE_HREF} className="btn btn-ghost">{PHONE_DISPLAY}</a>
        </div>
      </PageHero>

      <DeliveryInfo kicker="Условия" title="Что нужно знать до заказа" />

      <hr className="rule" />

      <div className="wrap">
        <section className="delivery">
          <Reveal as="span" className="kicker">Сроки</Reveal>
          <Reveal as="h2" className="section-title" delay={60}>Сколько ждать</Reveal>
          <Reveal className="info-table" delay={90}>
            <table>
              <thead>
                <tr>
                  <th>Тип заказа</th>
                  <th>Срок</th>
                </tr>
              </thead>
              <tbody>
                {TIMING.map(([type, time]) => (
                  <tr key={type}>
                    <td>{type}</td>
                    <td>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="promo-note">
            В праздники — 8 марта, 14 февраля, 1 сентября — поток заказов выше обычного,
            и доставка может занять больше времени. Мы говорим об этом сразу при заказе,
            а не задним числом: если не успеваем ко времени, вы узнаете об этом до оплаты.
          </p>
        </section>
      </div>

      <hr className="rule" />

      <div className="wrap">
        <section className="delivery">
          <Reveal as="span" className="kicker">Оплата</Reveal>
          <Reveal as="h2" className="section-title" delay={60}>Как оплатить заказ</Reveal>
          <div className="delivery-grid">
            {PAYMENT.map((item, i) => (
              <Reveal className="delivery-card" key={item.title} delay={i * 60}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <hr className="rule" />

      <Contacts />
    </div>
  );
}

import PageHero from '../../components/PageHero';
import CategoryShowcase from '../../components/CategoryShowcase';
import Reveal from '../../components/Reveal';
import {
  BRANCH_TITLES_OR,
  BRAND_FULL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from '../../data/content';
import { openGraph } from '../../lib/seo';
import { getPromosByCategory } from '../../lib/catalog';

export const metadata = {
  title: 'Букеты на 8 марта с доставкой по Бишкеку',
  description:
    'Цветы на 8 марта в Бишкеке: тюльпаны, розы, пионы и готовые наборы с шарами или сладостями. Работаем круглосуточно, в том числе в сам праздник. Доставка по городу.',
  alternates: { canonical: '/8-marta' },
  openGraph: openGraph({
    title: `Букеты на 8 марта · ${BRAND_FULL}`,
    description: 'Тюльпаны, розы, пионы и наборы к 8 марта. Круглосуточно, с доставкой по Бишкеку.',
    path: '/8-marta',
  }),
};

const TIPS = [
  {
    title: 'Бронируйте заранее',
    body: 'Тюльпаны и пионы к 8 марта разбирают быстрее всего. Заказ, оформленный за несколько дней, стоит дешевле и точно будет в нужном цвете — в сам праздник выбор уже сужается до того, что осталось.',
  },
  {
    title: 'Назовите время вручения',
    body: 'В праздник поток заказов выше обычного, поэтому мы развозим по слотам. Скажите, к какому часу нужен букет, — поставим вас в этот слот, а не «когда получится».',
  },
  {
    title: 'Один заказ на всех',
    body: 'Если поздравляете нескольких — маму, жену, коллег — соберём партию одинаковых или разных букетов и развезём по вашему списку адресов в один день.',
  },
  {
    title: 'В последний момент — тоже возьмём',
    body: `Мы работаем 24/7 и в сам праздник. Если вспомнили ночью или утром 8-го — пишите, соберём из того, что есть, и отправим. Забрать самим можно на ${BRANCH_TITLES_OR}.`,
  },
];

const SHOWCASE = ['roses', 'peonies', 'seasonal', 'combo', 'occasion'];

export default async function VosmoeMartaPage() {
  const items = await getPromosByCategory(SHOWCASE);

  return (
    <div className="page">
      <PageHero
        kicker="8 марта"
        title="Букеты на 8 марта с доставкой по Бишкеку"
        lead="Тюльпаны, розы, пионы и готовые наборы с шарами или сладостями. В праздник цветы разбирают быстро — лучше оформить заказ заранее, но мы работаем круглосуточно и в сам день, так что успеем и в последний момент."
        breadcrumb={[{ label: 'Букеты на 8 марта', href: '/8-marta' }]}
      >
        <div className="row" style={{ marginTop: 'var(--leading)' }}>
          <a href={WHATSAPP_HREF} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Забронировать в WhatsApp
          </a>
          <a href={PHONE_HREF} className="btn btn-ghost">{PHONE_DISPLAY}</a>
        </div>
      </PageHero>

      <div className="wrap">
        <section className="delivery">
          <Reveal as="span" className="kicker">Как не остаться без цветов</Reveal>
          <Reveal as="h2" className="section-title" delay={60}>Четыре вещи, о которых стоит знать</Reveal>
          <div className="delivery-grid">
            {TIPS.map((tip, i) => (
              <Reveal className="delivery-card" key={tip.title} delay={i * 60}>
                <h3 className="card-title">{tip.title}</h3>
                <p className="card-body">{tip.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <hr className="rule" />

      <CategoryShowcase items={items} kicker="К празднику" title="Что берут на 8 марта" />
    </div>
  );
}

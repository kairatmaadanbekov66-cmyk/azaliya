import Link from 'next/link';
import PageHero from '../../components/PageHero';
import Advantages from '../../components/Advantages';
import Contacts from '../../components/Contacts';
import Reveal from '../../components/Reveal';
import {
  BALLOONS_HANDLE,
  BRANCH_TITLES_AND,
  BRAND_FULL,
  INSTAGRAM_HANDLE,
  MAIN_BRANCH,
} from '../../data/content';
import { clampDescription, openGraph } from '../../lib/seo';

export const metadata = {
  title: 'О нас — цветочный магазин в Бишкеке',
  description: clampDescription(`${BRAND_FULL} — цветочная мастерская в Бишкеке, два магазина: на ${BRANCH_TITLES_AND}. Работаем круглосуточно, собираем букеты вручную, специализируемся на розах и пионах.`),
  alternates: { canonical: '/o-nas' },
  openGraph: openGraph({
    title: `О нас · ${BRAND_FULL}`,
    description: `Цветочная мастерская в Бишкеке, два магазина: на ${BRANCH_TITLES_AND}. Круглосуточно, букеты собираем руками.`,
    path: '/o-nas',
  }),
};

const SPECIALTIES = [
  {
    title: 'Розы поштучно',
    body: 'Основа ассортимента. Монобукеты от 25 до 501 розы, две длины стебля — 40 и 70 см. Плотная посадка стебель к стеблю, а не «пушистый» букет из воздуха и зелени.',
    href: '/katalog/51-roses',
    linkLabel: 'Смотреть розы',
  },
  {
    title: 'Пионы',
    body: 'Сезонная специализация, за которой к нам приходят отдельно. Собираем монобукетом или в сборной композиции, пока идёт поставка.',
    href: '/katalog/peonies',
    linkLabel: 'Смотреть пионы',
  },
  {
    title: 'Композиции и подарки',
    body: 'Шляпные коробки, корзины, композиции в вазе, наборы с мишкой, сладостями или шарами — когда одного букета мало.',
    href: '/katalog/hatbox',
    linkLabel: 'Смотреть композиции',
  },
  {
    title: 'Сезонные цветы',
    body: 'Сирень, альстромерии, гортензия, хризантемы, подсолнухи — то, что есть только в свой сезон и разбирается быстрее всего.',
    href: '/katalog/lilac',
    linkLabel: 'Смотреть сезонные',
  },
];

export default function ONasPage() {
  return (
    <div className="page">
      <PageHero
        kicker="О нас"
        title="Цветы, которые собирают руками, а не по шаблону"
        lead={`${BRAND_FULL} — цветочный магазин в Бишкеке: два адреса, на ${BRANCH_TITLES_AND}. Мы вторая точка «Азалии»: первую держит отдельная команда, а эти магазины и этот сайт — наши.`}
        breadcrumb={[{ label: 'О нас', href: '/o-nas' }]}
      />

      <div className="wrap">
        <Reveal className="storefront">
          <video
            src="/videos/ig-storefront-v2.mp4"
            poster="/images/promos/ig-storefront.jpg"
            muted
            loop
            playsInline
            autoPlay
            aria-label={`Витрина магазина ${BRAND_FULL} на ${MAIN_BRANCH.titleIn}`}
          />
          <figcaption className="storefront-caption">
            Наш магазин на {MAIN_BRANCH.titleIn} — заходите за цветами в любое время суток.
          </figcaption>
        </Reveal>
      </div>

      <div className="wrap">
        <section className="prose-section">
          <Reveal as="h2" className="section-title" delay={40}>Что мы делаем иначе</Reveal>
          <Reveal as="p" className="prose" delay={60}>
            Мы не держим витрину с готовыми букетами, которые ждут покупателя вторые сутки.
            Флорист собирает заказ заново, глядя на то, что свежее всего именно в сегодняшней
            поставке. Из-за этого мы редко называем точную цену «вслепую» — состав и стоимость
            зависят от того, что пришло, и честнее уточнить это в переписке, чем поставить
            на сайте красивую цифру и потом её пересматривать.
          </Reveal>
          <Reveal as="p" className="prose" delay={80}>
            Магазин работает круглосуточно, без выходных и праздников. Это не приписка мелким
            шрифтом: ночью в магазине действительно есть флорист, и ночная доставка работает
            так же, как дневная. Повод подарить цветы редко подстраивается под чужой график —
            поэтому мы и не закрываемся.
          </Reveal>
          <Reveal as="p" className="prose" delay={100}>
            Перед тем как курьер выедет, мы присылаем фото готового букета в WhatsApp.
            Если что-то не так — переберём состав или упаковку. Это нормальная часть работы,
            а не одолжение: вы платите за конкретный букет и имеете право его увидеть.
          </Reveal>
        </section>
      </div>

      <hr className="rule" />

      <Advantages />

      <hr className="rule" />

      <div className="wrap">
        <section className="prose-section">
          <Reveal as="span" className="kicker">Ассортимент</Reveal>
          <Reveal as="h2" className="section-title" delay={60}>На чём мы специализируемся</Reveal>
          <div className="delivery-grid" style={{ marginTop: 'var(--leading)' }}>
            {SPECIALTIES.map((item, i) => (
              <Reveal className="delivery-card" key={item.title} delay={i * 60}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.body}</p>
                <Link href={item.href} className="inline-link">{item.linkLabel} →</Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <hr className="rule" />

      <div className="wrap">
        <section className="prose-section">
          <Reveal as="h2" className="section-title" delay={40}>Партнёры и соцсети</Reveal>
          <Reveal as="p" className="prose" delay={60}>
            Шары мы делаем вместе с {BALLOONS_HANDLE} — вам не нужно оформлять два заказа
            в двух местах, напишите нам, и приедет всё сразу. Свежие работы и то, что есть
            в наличии прямо сейчас, выкладываем в Instagram: {INSTAGRAM_HANDLE}.
          </Reveal>
        </section>
      </div>

      <hr className="rule" />

      <Contacts />
    </div>
  );
}

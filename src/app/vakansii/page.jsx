import PageHero from '../../components/PageHero';
import Vacancy from '../../components/Vacancy';
import Reveal from '../../components/Reveal';
import {
  BRAND_FULL,
  MAIN_BRANCH,
  SITE_URL,
  VACANCY_PHONE_DISPLAY,
  VACANCY_PHONE_HREF,
  VACANCY_REQUIREMENTS,
} from '../../data/content';
import { openGraph } from '../../lib/seo';

export const metadata = {
  title: 'Вакансия флориста в Бишкеке',
  description: `${BRAND_FULL} ищет флориста в магазин на ${MAIN_BRANCH.titleIn} в Бишкеке. Обязательно с опытом работы. Дневная смена 09:00–21:00, ночная 21:00–09:00.`,
  alternates: { canonical: '/vakansii' },
  openGraph: openGraph({
    title: `Вакансия флориста · ${BRAND_FULL}`,
    description: `Ищем флориста в магазин на ${MAIN_BRANCH.titleIn}. Опыт обязателен, смены дневная и ночная.`,
    path: '/vakansii',
  }),
};

const OFFER = [
  {
    title: 'Стабильный поток заказов',
    body: 'Магазин работает круглосуточно, заказы идут ровно — не будет смен, где вы просто сидите в пустом зале.',
  },
  {
    title: 'График по договорённости',
    body: '2/2 или сменами по 24 часа — обсуждаем на собеседовании и подстраиваем под вас, а не наоборот.',
  },
  {
    title: 'Свобода в сборке',
    body: 'Мы не работаем по каталогу «повторить точь-в-точь». Флорист сам решает форму и палитру под запрос клиента.',
  },
  {
    title: 'Рост в новых техниках',
    body: 'Свадебная флористика, оформление мероприятий, крупные корзины — если хотите, будете вести такие заказы.',
  },
];

// JobPosting без validThrough — вакансия открыта бессрочно, пока не закроем.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'Флорист',
  description:
    'Сборка букетов и композиций в цветочном магазине в Бишкеке. Обязателен опыт работы флористом, чувство формы и цвета, скорость в потоке заказов. Две смены: дневная 09:00–21:00 и ночная 21:00–09:00.',
  employmentType: 'FULL_TIME',
  hiringOrganization: {
    '@type': 'Organization',
    name: BRAND_FULL,
    sameAs: SITE_URL,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      streetAddress: MAIN_BRANCH.title,
      addressLocality: 'Бишкек',
      addressRegion: 'Свердловский район',
      addressCountry: 'KG',
    },
  },
  applicantLocationRequirements: { '@type': 'Country', name: 'Кыргызстан' },
  qualifications: VACANCY_REQUIREMENTS.join('; '),
  url: `${SITE_URL}/vakansii`,
  directApply: true,
  applicationContact: {
    '@type': 'ContactPoint',
    telephone: VACANCY_PHONE_HREF.replace('tel:', ''),
    contactType: 'HR',
  },
  workHours: 'Дневная смена 09:00–21:00, ночная смена 21:00–09:00',
};

export default function VakansiiPage() {
  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker="Вакансии"
        title="Ищем флориста в магазин на Московской"
        lead={`${BRAND_FULL} — цветочный магазин на ${MAIN_BRANCH.titleIn} в Бишкеке, работаем круглосуточно в две смены. Нужен флорист обязательно с опытом: свободная сборка букетов и композиций, чувство формы и цвета, скорость в потоке заказов.`}
        breadcrumb={[{ label: 'Вакансии', href: '/vakansii' }]}
      />

      <Vacancy />

      <hr className="rule" />

      <div className="wrap">
        <section className="delivery">
          <Reveal as="span" className="kicker">Что предлагаем</Reveal>
          <Reveal as="h2" className="section-title" delay={60}>Условия работы</Reveal>
          <div className="delivery-grid">
            {OFFER.map((item, i) => (
              <Reveal className="delivery-card" key={item.title} delay={i * 60}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="promo-note">
            Зарплату обсуждаем на собеседовании — она зависит от опыта и смены.
            Звоните по номеру для откликов: <a href={VACANCY_PHONE_HREF}>{VACANCY_PHONE_DISPLAY}</a>.
            Коротко расскажите про опыт и пришлите пару фото своих работ, если есть.
          </p>
        </section>
      </div>
    </div>
  );
}

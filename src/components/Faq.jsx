import Reveal from './Reveal';
import { FAQ_ITEMS } from '../data/content';

export default function Faq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="faq">
        <Reveal as="span" className="kicker">Частые вопросы</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>Прежде чем писать нам</Reveal>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) => (
            <Reveal key={item.question} delay={i * 60}>
              <details className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

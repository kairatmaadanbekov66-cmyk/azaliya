import { Star } from 'lucide-react';
import Reveal from './Reveal';
import { REVIEWS, REVIEWS_SOURCE } from '../data/content';

// Отзывы взяты с карточки магазина в 2ГИС и приведены дословно, с явной ссылкой
// на источник — читатель должен видеть, откуда они, и иметь возможность проверить.
//
// Разметку Review/AggregateRating здесь сознательно НЕ добавляем: Google запрещает
// размечать на своём сайте отзывы, собранные на стороннем сервисе, как собственный
// рейтинг. Показываем как обычный текст со ссылкой — это честно и безопасно.
export default function Reviews() {
  return (
    <div className="wrap">
      <section className="reviews">
        <div className="reviews-head">
          <div>
            <Reveal as="span" className="kicker">Отзывы</Reveal>
            <Reveal as="h2" className="reviews-title" delay={60}>
              Что пишут те, кто уже покупал
            </Reveal>
          </div>
          <Reveal className="reviews-rating" delay={80}>
            <span className="reviews-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} />)}
            </span>
            <span className="reviews-score">
              {REVIEWS_SOURCE.rating} · {REVIEWS_SOURCE.count} оценок в{' '}
              <a href={REVIEWS_SOURCE.href} target="_blank" rel="noopener noreferrer">
                {REVIEWS_SOURCE.name}
              </a>
            </span>
          </Reveal>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review, i) => (
            <Reveal as="figure" className="review-card" key={review.id} delay={i * 70}>
              <blockquote>{review.text}</blockquote>
              <figcaption>{review.author}</figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="reviews-note" delay={120}>
          Отзывы приведены дословно с карточки магазина в {REVIEWS_SOURCE.name} —{' '}
          <a href={REVIEWS_SOURCE.href} target="_blank" rel="noopener noreferrer">
            посмотреть все и оставить свой
          </a>.
        </Reveal>
      </section>
    </div>
  );
}

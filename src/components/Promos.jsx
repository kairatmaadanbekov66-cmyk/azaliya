import ImagePlaceholder from './ImagePlaceholder';
import Reveal from './Reveal';
import { useInViewVideo } from '../hooks/useInViewVideo';
import { PROMOS, ROSE_PRICES } from '../data/content';

function PromoCard({ promo, onOrder, delay }) {
  const videoRef = useInViewVideo();

  return (
    <Reveal className="promo-card card" delay={delay}>
      <figure className="promo-figure">
        <span className={`promo-badge ${promo.tagClass}`}>{promo.tag}</span>
        {promo.video ? (
          <video
            ref={videoRef}
            className="promo-media"
            src={promo.video}
            poster={promo.image}
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : promo.image ? (
          <img className="promo-media" src={promo.image} alt={promo.imageLabel} loading="lazy" />
        ) : (
          <ImagePlaceholder label={promo.imageLabel} />
        )}
      </figure>
      <h3 className="card-title">{promo.title}</h3>
      <p className="card-body">{promo.body}</p>
      <p className="promo-price">
        {promo.price}
        {promo.was && <span className="was">{promo.was}</span>}
      </p>
      <button
        type="button"
        className="btn btn-primary promo-order-btn"
        onClick={() => onOrder(promo.title)}
      >
        Заказать
      </button>
    </Reveal>
  );
}

export default function Promos({ onOrder }) {
  return (
    <div className="wrap">
      <section className="promos" id="promos">
        <Reveal as="span" className="kicker">Наши предложения</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          Букеты, от которых перехватывает дыхание
        </Reveal>
        <div className="promo-grid">
          {PROMOS.map((promo, i) => (
            <PromoCard promo={promo} onOrder={onOrder} key={promo.id} delay={i * 90} />
          ))}
        </div>

        <Reveal className="rose-price-table">
          <h3 className="card-title">Розы поштучно</h3>
          <table>
            <thead>
              <tr>
                <th>Количество</th>
                <th>40 см</th>
                <th>70 см</th>
              </tr>
            </thead>
            <tbody>
              {ROSE_PRICES.map((row) => (
                <tr key={row.count}>
                  <td>{row.count}</td>
                  <td>{row.p40 ?? '—'}</td>
                  <td>{row.p70 ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <p className="promo-note">
          Бесплатная доставка по Бишкеку при заказе от 3 000 сом. Актуальные
          цены и наличие уточняйте у флориста по телефону — сезон меняет и
          цветы, и цену.
        </p>
      </section>
    </div>
  );
}

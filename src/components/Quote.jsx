import Reveal from './Reveal';

export default function Quote() {
  return (
    <div className="wrap">
      <section className="quote">
        <Reveal as="figure">
          <blockquote>
            «Заказала букет в час ночи — думала, до утра никто не ответит.
            Через сорок минут курьер уже был у подъезда. Такого в Бишкеке я
            ещё не встречала.»
          </blockquote>
          <figcaption>— постоянная клиентка, Свердловский район</figcaption>
        </Reveal>
      </section>
    </div>
  );
}

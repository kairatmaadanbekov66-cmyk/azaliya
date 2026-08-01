import { Check } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';
import Reveal from './Reveal';
import { VACANCY_REQUIREMENTS, PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function Vacancy() {
  return (
    <div className="wrap">
      <section className="vacancy" id="vacancy">
        <div className="vacancy-card">
          <Reveal className="vacancy-copy">
            <span className="kicker">Присоединяйтесь к команде</span>
            <h2 className="section-title">Ищем опытных флористов</h2>
            <p className="note">
              Оба филиала набирают флористов с хорошим опытом работы:
              свободная сборка букетов и композиций, вкус к форме и цвету,
              скорость на потоке заказов. Стабильный график, живой поток
              клиентов, обучение новым техникам.
            </p>
            <ul className="vacancy-list">
              {VACANCY_REQUIREMENTS.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="vacancy-actions">
              <a href={PHONE_HREF} className="btn btn-primary">Откликнуться по телефону</a>
              <a href={WHATSAPP_HREF} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Написать в WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal as="figure" className="vacancy-photo" delay={100}>
            <ImagePlaceholder
              label="Флорист за работой"
              style={{ aspectRatio: '1093 / 1600' }}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

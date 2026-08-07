import { Check } from 'lucide-react';
import Reveal from './Reveal';
import { VACANCY_REQUIREMENTS, VACANCY_PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function Vacancy() {
  return (
    <div className="wrap">
      <section className="vacancy" id="vacancy">
        <div className="vacancy-card">
          <Reveal className="vacancy-copy">
            <span className="kicker">Присоединяйтесь к команде</span>
            <h2 className="section-title">Нужны руки, которые чувствуют цветок</h2>
            <p className="note">
              Ищем флористов с уверенным опытом: свободная сборка букетов и
              композиций, чувство формы и цвета, скорость в потоке заказов.
              В ответ — стабильный график, живой поток клиентов и возможность
              расти в новых техниках.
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
              <a href={VACANCY_PHONE_HREF} className="btn btn-primary">Позвонить и откликнуться</a>
              <a href={WHATSAPP_HREF} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Написать в WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { Camera, Clock4, Scissors, Truck } from 'lucide-react';
import Reveal from './Reveal';
import { ADVANTAGES } from '../data/content';

const ICONS = { clock: Clock4, scissors: Scissors, truck: Truck, camera: Camera };

export default function Advantages() {
  return (
    <div className="wrap">
      <section className="advantages" id="pochemu-my">
        <Reveal as="span" className="kicker">Почему к нам возвращаются</Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          Четыре вещи, за которые нас держат в контактах
        </Reveal>
        <div className="advantages-grid">
          {ADVANTAGES.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Clock4;
            return (
              <Reveal className="advantage-card" key={item.id} delay={i * 80}>
                <span className="advantage-icon">
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                </span>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}

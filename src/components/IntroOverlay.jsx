'use client';

import { useEffect } from 'react';
import { BRAND_NAME } from '../data/content';

// Флаг на уровне модуля живёт столько же, сколько загруженная страница.
// На сервере он всегда false (эффекты там не выполняются), поэтому серверная
// разметка и первый клиентский рендер совпадают — расхождения гидратации нет.
let playedThisLoad = false;

// Заставка рисуется сразу в серверной разметке и анимируется чистым CSS
// (@keyframes в globals.css). Это принципиально: раньше компонент возвращал null
// до гидратации, и при первом заходе успевал мелькнуть сам сайт — сначала шапка,
// потом уже заставка.
//
// Клиентским компонент сделан ровно ради одной вещи: не проигрывать заставку
// повторно при переходе на главную с другой страницы. Клик по логотипу не должен
// каждый раз запускать двухсекундную заставку.
export default function IntroOverlay() {
  useEffect(() => {
    playedThisLoad = true;
  }, []);

  if (playedThisLoad) return null;

  return (
    <div className="intro" aria-hidden="true">
      <span className="intro-veil" />

      <span className="intro-bloom">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="intro-petal" style={{ '--i': i }} />
        ))}
      </span>

      <div className="intro-mark">
        <span className="intro-word">
          {[...BRAND_NAME].map((ch, i) => (
            <span key={i} className="intro-letter" style={{ '--i': i }}>{ch}</span>
          ))}
        </span>
        <span className="intro-word-tag">flowers two</span>
        <span className="intro-rule" />
      </div>
    </div>
  );
}

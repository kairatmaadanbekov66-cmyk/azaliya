'use client';

import { useEffect, useRef, useState } from 'react';

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // threshold: 0 — принципиально. С прежним 0.15 блоки выше экрана (секции,
    // длинные карточки) не появлялись никогда: доля видимой площади у них
    // физически не дотягивает до 15%, и observer не срабатывал.
    // Отрицательный нижний rootMargin даёт появиться чуть раньше края экрана.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);

    // Если блок уже в зоне видимости, не ждём скролла — показываем сразу.
    // Через кадр, а не сразу: при перезагрузке браузер восстанавливает позицию
    // прокрутки уже после монтирования, и мгновенная проверка меряет не то место.
    const raf = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) setVisible(true);
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

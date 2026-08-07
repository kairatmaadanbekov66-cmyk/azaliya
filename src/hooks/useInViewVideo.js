import { useEffect, useRef, useState } from 'react';

// Видео в карточке подключается только когда карточка подъезжает к экрану.
// До этого в разметке лежит постер-картинка.
//
// Зачем: на странице каталога 19 карточек с роликами. Если отрисовать 19 тегов
// <video> сразу, браузер откроет столько же соединений и заведёт столько же
// декодеров — именно от этого сайт заметно тормозил на телефоне. Теперь в любой
// момент живо примерно столько роликов, сколько реально видно.
export function useLazyVideo({ rootMargin = '300px 0px' } = {}) {
  const holderRef = useRef(null);
  const videoRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Шаг 1: подъехали к экрану — можно вставлять <video> в разметку.
  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  // Шаг 2: ролик реально на экране — играем, ушёл — ставим на паузу.
  useEffect(() => {
    const el = videoRef.current;
    if (!mounted || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return { holderRef, videoRef, mounted };
}

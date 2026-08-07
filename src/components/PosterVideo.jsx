'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

// Крупное видео на первом экране: сначала оптимизированный постер, видео следом.
//
// Зачем так. Атрибут poster у <video> берёт файл как есть, мимо оптимизатора
// картинок — то есть сырой JPEG на 300 КБ. Замер на проде показал, что именно
// этот постер и был самым большим отрисованным элементом: LCP 4.0 с на главной
// и 4.5 с на карточке товара. Через next/image та же картинка уезжает в AVIF
// в несколько раз легче и с правильным размером под экран.
//
// Видео монтируется только после события load, чтобы не тянуть мегабайты
// наперегонки с первым экраном, и проявляется, когда реально готово играть.
export default function PosterVideo({ src, poster, alt, sizes, priority = false, className = '' }) {
  const [showVideo, setShowVideo] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!src) return;
    if (document.readyState === 'complete') {
      setShowVideo(true);
      return;
    }
    const onLoad = () => setShowVideo(true);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [src]);

  return (
    <>
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: 'cover' }}
        className={className}
      />
      {src && showVideo && (
        <video
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          className={`poster-video ${ready ? 'is-ready' : ''} ${className}`.trim()}
          onCanPlay={() => setReady(true)}
        />
      )}
    </>
  );
}

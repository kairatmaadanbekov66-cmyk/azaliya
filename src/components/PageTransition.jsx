'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { usePathname } from 'next/navigation';

// Только появление, без анимации ухода — и поэтому без AnimatePresence.
//
// Раньше здесь был AnimatePresence с exit-анимацией. В App Router это давало
// настоящий баг: пока старая страница «уходила», в DOM висели обе, контент
// дублировался и новую страницу утаскивало вниз за пределы экрана — при переходе
// по карточке пользователь видел пустоту, а F5 всё «чинил».
//
// Второе важное: при ПЕРВОЙ загрузке анимации нет вообще (initial={false}).
// Затухание с нуля на старте прятало не только контент, но и заставку, которая
// лежит внутри этой обёртки — полсекунды был виден только хедер поверх пустоты.
// Плавное появление имеет смысл при переходах между страницами, а не при входе.
export default function PageTransition({ children }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  if (reduceMotion) return children;

  return (
    <motion.div
      key={pathname}
      initial={firstRender.current ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

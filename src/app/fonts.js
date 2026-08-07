import { Playfair_Display, Inter } from 'next/font/google';

// Оба шрифта подключены БЕЗ параметра weight — и это осознанно.
// Если перечислить начертания, next/font качает по отдельному файлу на каждое:
// было 8 файлов, шесть из которых ещё и предзагружались с высоким приоритетом
// и отбирали канал у главной картинки первого экрана (её 57 КБ ехали 2.9 с).
// Без weight подключается вариативная версия: один файл покрывает весь диапазон.
//
// Подмножества — только latin и cyrillic: символов из latin-ext и cyrillic-ext
// на сайте нет ни одного. Кириллицу у обоих проверяли отдельно — она есть.
export const displayFont = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  style: ['normal', 'italic'],
  variable: '--font-display-raw',
  display: 'swap',
});

export const bodyFont = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body-raw',
  display: 'swap',
});

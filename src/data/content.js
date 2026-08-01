export const PHONE_DISPLAY = '+996 704 176 017';
export const PHONE_HREF = 'tel:+996704176017';
export const WHATSAPP_HREF = 'https://wa.me/996704176017';

export const PROMOS = [
  {
    id: 'promo-teddy-combo',
    tag: 'Комбо-набор',
    tagClass: 'tag-accent',
    title: 'Мишка + розы',
    body: 'Букет роз и плюшевый мишка в комплекте — готовый подарок, ничего докупать не нужно.',
    price: '3 000 сом',
    was: null,
    image: '/images/promos/teddy-combo.jpg',
    video: '/videos/teddy-combo.mp4',
    imageLabel: 'Мишка и букет роз',
  },
  {
    id: 'promo-51-roses',
    tag: 'Монобукет',
    tagClass: 'tag-outline',
    title: '51 роза',
    body: 'Плотный монобукет из 51 розы. Стебель 40 см или 70 см — на выбор.',
    price: 'от 2 500 сом',
    was: null,
    image: '/images/promos/roses-51.jpg',
    video: '/videos/roses-51.mp4',
    imageLabel: 'Монобукет из 51 розы',
  },
  {
    id: 'promo-101-roses',
    tag: 'Хит',
    tagClass: 'tag-accent-2',
    title: '101 роза в авторской переноске',
    body: 'Фирменная сумка-переноска Azaliya с плотной укладкой из 101 розы.',
    price: 'от 3 800 сом',
    was: null,
    image: '/images/promos/roses-101.jpg',
    video: '/videos/roses-101.mp4',
    imageLabel: '101 роза в авторской переноске',
  },
  {
    id: 'promo-201-basket',
    tag: 'Премиум',
    tagClass: 'tag-accent',
    title: '201 роза в роскошной корзине',
    body: 'Крупная посадка из 201 розы в плетёной корзине — подарок, который запоминается.',
    price: 'Цена по запросу',
    was: null,
    image: '/images/promos/basket-201.jpg',
    video: '/videos/basket-201.mp4',
    imageLabel: '201 роза в роскошной корзине',
  },
];

// Прайс на розы поштучно — по данным владельца (актуально на июль 2026)
export const ROSE_PRICES = [
  { count: '25 роз', p40: null, p70: '3 000 сом' },
  { count: '35 роз', p40: null, p70: '3 500 сом' },
  { count: '51 роза', p40: '2 500 сом', p70: '4 500 сом' },
  { count: '101 роза', p40: '3 800 сом', p70: '9 000 сом' },
];

export const BRANCHES = [
  {
    id: 'branch-1',
    tag: 'Филиал 1 · открыто 24/7',
    title: 'Лермонтова, 6',
    address: 'Свердловский район, Бишкек',
  },
  {
    id: 'branch-2',
    tag: 'Филиал 2 · открыто 24/7',
    title: 'Московская, 163',
    address: 'Свердловский район, Бишкек',
  },
];

export const VACANCY_REQUIREMENTS = [
  'Опыт сборки букетов от 1 года',
  'График 2/2 или 24/7 по договорённости',
  'Работа на одном из двух филиалов — Лермонтова, 6 или Московская, 163',
];

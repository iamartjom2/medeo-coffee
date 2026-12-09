export interface PriceOption {
  volume: string;
  price: string;
}

export interface MenuItemType {
  id: string;
  name: string;
  category: 'drinks' | 'hotdogs' | 'desserts' | 'seasonal';
  description?: string;
  weight?: string;
  price: string;
  image: string;
  badge?: string;
  featured?: boolean;
  prices?: PriceOption[];
}

export interface CategoryType {
  id: 'drinks' | 'hotdogs' | 'desserts' | 'seasonal';
  name: string;
  label: string;
}

export const CATEGORIES: CategoryType[] = [
  { id: 'hotdogs', name: 'Хот-доги', label: 'Горячие street-food доги' },
  { id: 'drinks', name: 'Напитки', label: 'Авторский и классический кофе' },
  { id: 'desserts', name: 'Десерты', label: 'Свежая выпечка и торты' },
  { id: 'seasonal', name: 'Сезонное меню', label: 'Зимние напитки' },
];

export const MENU_ITEMS: MenuItemType[] = [
  // НАПИТКИ (ОБНОВЛЕНЫ ПО НОВОМУ МЕНЮ MEDEO)
  {
    id: 'espresso',
    name: 'Эспрессо',
    category: 'drinks',
    weight: '30 / 60 мл',
    price: 'от 60 ₽',
    image: '/images/hero/menu-espresso.webp',
    prices: [
      { volume: '30 мл', price: '60 ₽' },
      { volume: '60 мл', price: '100 ₽' },
    ],
  },
  {
    id: 'americano',
    name: 'Американо',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 70 ₽',
    image: '/images/hero/menu-americano.webp',
    prices: [
      { volume: '250 мл', price: '70 ₽' },
      { volume: '350 мл', price: '135 ₽' },
      { volume: '450 мл', price: '185 ₽' },
    ],
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 100 ₽',
    image: '/images/hero/menu-cappuccino.webp',
    featured: true,
    prices: [
      { volume: '250 мл', price: '100 ₽' },
      { volume: '350 мл', price: '160 ₽' },
      { volume: '450 мл', price: '205 ₽' },
    ],
  },
  {
    id: 'latte',
    name: 'Латте',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 100 ₽',
    image: '/images/hero/menu-latte.webp',
    featured: true,
    prices: [
      { volume: '250 мл', price: '100 ₽' },
      { volume: '350 мл', price: '160 ₽' },
      { volume: '450 мл', price: '205 ₽' },
    ],
  },
  {
    id: 'flat-white',
    name: 'Флет Уайт',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 140 ₽',
    image: '/images/hero/menu-flatwhite.webp',
    featured: true,
    prices: [
      { volume: '250 мл', price: '140 ₽' },
      { volume: '350 мл', price: '185 ₽' },
      { volume: '450 мл', price: '220 ₽' },
    ],
  },
  {
    id: 'bumble',
    name: 'Бамбл кофе',
    category: 'drinks',
    weight: '350 / 600 мл',
    price: 'от 413 ₽',
    image: '/images/hero/menu-bumble.webp',
    prices: [
      { volume: '350 мл', price: '413 ₽' },
      { volume: '600 мл', price: '449 ₽' },
    ],
  },
  {
    id: 'bumble-grapefruit',
    name: 'Бамбл кофе',
    description: 'на грейпфруте',
    category: 'drinks',
    weight: '350 / 600 мл',
    price: 'от 479 ₽',
    image: '/images/hero/menu-bumble-grapefruit.webp',
    prices: [
      { volume: '350 мл', price: '479 ₽' },
      { volume: '600 мл', price: '511 ₽' },
    ],
  },
  {
    id: 'tea',
    name: 'Чай',
    description: 'в ассортименте',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 95 ₽',
    image: '/images/hero/menu-tea.webp',
    prices: [
      { volume: '250 мл', price: '95 ₽' },
      { volume: '350 мл', price: '150 ₽' },
      { volume: '450 мл', price: '185 ₽' },
    ],
  },
  {
    id: 'hot-chocolate',
    name: 'Горячий шоколад',
    category: 'drinks',
    weight: '250 / 350 / 450 мл',
    price: 'от 115 ₽',
    image: '/images/hero/menu-hot-chocolate.webp',
    prices: [
      { volume: '250 мл', price: '115 ₽' },
      { volume: '350 мл', price: '160 ₽' },
      { volume: '450 мл', price: '205 ₽' },
    ],
  },
  {
    id: 'lemonades',
    name: 'Лимонады',
    description: 'в ассортименте',
    category: 'drinks',
    weight: '450 мл',
    price: '210 ₽',
    image: '/images/hero/menu-lemonades.webp',
    prices: [
      { volume: '450 мл', price: '210 ₽' },
    ],
  },

  // ХОТ-ДОГИ
  {
    id: 'greek-dog',
    name: 'Греческий дог',
    category: 'hotdogs',
    price: '229 ₽',
    image: '/images/hotdogs/menu-greek-dog.webp',
    badge: 'ХИТ',
    featured: true,
  },
  {
    id: 'mexican-dog',
    name: 'Мексиканский дог',
    category: 'hotdogs',
    price: '195 ₽',
    badge: 'ПИКАНТНЫЙ',
    image: '/images/hotdogs/menu-mexican-dog.webp',
    featured: true,
  },
  {
    id: 'caprese-dog',
    name: 'Капрезе дог',
    category: 'hotdogs',
    price: '217 ₽',
    image: '/images/hotdogs/menu-italian-dog.webp',
    featured: true,
  },
  {
    id: 'caesar-dog',
    name: 'Цезарь дог',
    category: 'hotdogs',
    price: '215 ₽',
    image: '/images/hotdogs/menu-caesar-dog.webp',
    featured: true,
  },
  {
    id: 'hrust-dog',
    name: 'Хруст дог',
    category: 'hotdogs',
    price: '229 ₽',
    image: '/images/hotdogs/menu-danish-dog.webp',
    featured: true,
  },
  {
    id: 'french-dog',
    name: 'Французский дог',
    category: 'hotdogs',
    price: '180 ₽',
    image: '/images/hotdogs/menu-bavarian-dog.webp',
  },
  {
    id: 'uncle-stepa-dog',
    name: 'Дядя Степа дог',
    category: 'hotdogs',
    price: '139 ₽',
    image: '/images/hotdogs/menu-american-dog.webp',
  },
  {
    id: 'danish-dog',
    name: 'Датский дог',
    category: 'hotdogs',
    price: '185 ₽',
    image: '/images/hotdogs/menu-fresh-dog.webp',
  },
  {
    id: 'fresh-mresh-dog',
    name: 'Фреш Мреш дог',
    category: 'hotdogs',
    price: '205 ₽',
    image: '/images/hotdogs/menu-cheese-dog.webp',
  },

  // ДЕСЕРТЫ
  {
    id: 'cheesecake-ny',
    name: 'Чизкейк Нью-Йорк',
    category: 'desserts',
    price: '179 ₽',
    image: '/images/hero/menu-dessert-cheesecake-classic.webp',
    featured: true,
  },
  {
    id: 'brownie-caramel-hazelnut',
    name: 'Брауни',
    description: 'с карамелью и фундуком',
    category: 'desserts',
    price: '234 ₽',
    image: '/images/hero/hero-brownie-stack.webp',
    featured: true,
  },
  {
    id: 'milk-velvet-cake',
    name: 'Торт молочный бархат',
    category: 'desserts',
    price: '185 ₽',
    image: '/images/desserts/milk-velvet-cake.webp',
  },
  {
    id: 'orange-muffin',
    name: 'Маффин апельсиновый',
    category: 'desserts',
    price: '150 ₽',
    image: '/images/desserts/orange-muffin.webp',
  },
  {
    id: 'ricotta-pear-pie',
    name: 'Пирог рикотта с грушей',
    category: 'desserts',
    price: '185 ₽',
    image: '/images/desserts/ricotta-pear-pie.webp',
  },
  {
    id: 'coconut-cheesecake',
    name: 'Чизкейк кокосовый',
    category: 'desserts',
    price: '235 ₽',
    image: '/images/desserts/coconut-cheesecake.webp',
  },

  // СЕЗОННОЕ МЕНЮ
  {
    id: 'spiced-blackberry-raf',
    name: 'Пряный ежевичный раф',
    category: 'seasonal',
    badge: 'ЗИМНЯЯ НОВИНКА',
    weight: '350 / 450 мл',
    price: 'от 385 ₽',
    image: '/images/seasonal/winter-spiced-blackberry-raf.webp',
    featured: true,
    prices: [
      { volume: '350 мл', price: '385 ₽' },
      { volume: '450 мл', price: '475 ₽' },
    ],
  },
  {
    id: 'snowy-bounty',
    name: 'Снежное баунти',
    category: 'seasonal',
    badge: 'ЗИМНЯЯ НОВИНКА',
    weight: '350 / 450 мл',
    price: 'от 350 ₽',
    image: '/images/seasonal/winter-snowy-bounty.webp',
    featured: true,
    prices: [
      { volume: '350 мл', price: '350 ₽' },
      { volume: '450 мл', price: '450 ₽' },
    ],
  },
  {
    id: 'citrus-brownie',
    name: 'Цитрусовый брауни',
    category: 'seasonal',
    badge: 'ЗИМНЯЯ НОВИНКА',
    weight: '350 / 450 мл',
    price: 'от 350 ₽',
    image: '/images/seasonal/winter-citrus-brownie.webp',
    featured: true,
    prices: [
      { volume: '350 мл', price: '350 ₽' },
      { volume: '450 мл', price: '450 ₽' },
    ],
  },
  {
    id: 'apple-strudel',
    name: 'Яблочный штрудель',
    category: 'seasonal',
    badge: 'ЗИМНЯЯ НОВИНКА',
    weight: '350 / 450 мл',
    price: 'от 370 ₽',
    image: '/images/seasonal/winter-apple-strudel.webp',
    featured: true,
    prices: [
      { volume: '350 мл', price: '370 ₽' },
      { volume: '450 мл', price: '465 ₽' },
    ],
  },
  {
    id: 'berry-mulled-wine',
    name: 'Ягодный глинтвейн',
    category: 'seasonal',
    badge: 'ЗИМНЯЯ НОВИНКА',
    weight: '350 / 450 мл',
    price: 'от 350 ₽',
    image: '/images/seasonal/winter-berry-gluhwein.webp',
    featured: true,
    prices: [
      { volume: '350 мл', price: '350 ₽' },
      { volume: '450 мл', price: '450 ₽' },
    ],
  },
];

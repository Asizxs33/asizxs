import { Category, MenuItem } from '../types/menu';

export const categories: Category[] = [
  { id: 'cold-coffee', name: 'Cold Coffee', nameKz: 'Суық кофе', nameRu: 'Холодное кофе', icon: '🧊' },
  { id: 'hot-coffee', name: 'Hot Coffee', nameKz: 'Ыстық кофе', nameRu: 'Горячее кофе', icon: '☕' },
  { id: 'lemonades', name: 'Lemonades', nameKz: 'Лимонадтар', nameRu: 'Лимонады', icon: '🍋' },
  { id: 'bubble-tea', name: 'Bubble Tea', nameKz: 'Бабл-ти', nameRu: 'Бабл-ти', icon: '🧋' },
  { id: 'fresh', name: 'Fresh Juices', nameKz: 'Фрештер', nameRu: 'Фреши', icon: '🥤' },
  { id: 'ice-cream', name: 'Ice Cream', nameKz: 'Мороженое', nameRu: 'Мороженое', icon: '🍦' },
  { id: 'desserts', name: 'Desserts', nameKz: 'Десерттер', nameRu: 'Десерты', icon: '🍰' },
];

export const menuItems: MenuItem[] = [
  // Суық кофе (Cold Coffee)
  {
    id: 1,
    name: 'Iced Latte',
    nameKz: 'Айс латте',
    nameRu: 'Айс латте',
    price: 1200,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  {
    id: 2,
    name: 'Iced Cappuccino',
    nameKz: 'Айс капучино',
    nameRu: 'Айс капучино',
    price: 1100,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  {
    id: 3,
    name: 'Frappuccino',
    nameKz: 'Фраппучино',
    nameRu: 'Фраппучино',
    price: 1300,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  {
    id: 4,
    name: 'Iced Americano',
    nameKz: 'Айс американо',
    nameRu: 'Айс американо',
    price: 900,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  {
    id: 5,
    name: 'Cold Brew',
    nameKz: 'Холд брю',
    nameRu: 'Колд брю',
    price: 1000,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  {
    id: 6,
    name: 'Iced Macchiato',
    nameKz: 'Айс макиато',
    nameRu: 'Айс макиато',
    price: 1150,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'cold-coffee'
  },
  // Ыстық кофе (Hot Coffee)
  {
    id: 20,
    name: 'Espresso',
    nameKz: 'Эспрессо',
    nameRu: 'Эспрессо',
    price: 800,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 21,
    name: 'Cappuccino',
    nameKz: 'Капучино',
    nameRu: 'Капучино',
    price: 1000,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 22,
    name: 'Latte',
    nameKz: 'Латте',
    nameRu: 'Латте',
    price: 1100,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 23,
    name: 'Americano',
    nameKz: 'Американо',
    nameRu: 'Американо',
    price: 700,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 24,
    name: 'Mocha',
    nameKz: 'Мокко',
    nameRu: 'Мокко',
    price: 1200,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 25,
    name: 'Flat White',
    nameKz: 'Флэт уайт',
    nameRu: 'Флэт уайт',
    price: 1100,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 26,
    name: 'Cortado',
    nameKz: 'Кортадо',
    nameRu: 'Кортадо',
    price: 950,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  {
    id: 27,
    name: 'Macchiato',
    nameKz: 'Макиато',
    nameRu: 'Макиато',
    price: 900,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'hot-coffee'
  },
  // Лимонадтар (Lemonades)
  {
    id: 30,
    name: 'Classic Lemonade',
    nameKz: 'Классикалық лимонад',
    nameRu: 'Классический лимонад',
    price: 800,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'lemonades'
  },
  {
    id: 31,
    name: 'Strawberry Lemonade',
    nameKz: 'Құлпынай лимонады',
    nameRu: 'Клубничный лимонад',
    price: 950,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'lemonades'
  },
  {
    id: 32,
    name: 'Mint Lemonade',
    nameKz: 'Жаңжабүл лимонады',
    nameRu: 'Мятный лимонад',
    price: 900,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'lemonades'
  },
  {
    id: 33,
    name: 'Peach Lemonade',
    nameKz: 'Шабдалы лимонады',
    nameRu: 'Персиковый лимонад',
    price: 950,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'lemonades'
  },
  {
    id: 34,
    name: 'Raspberry Lemonade',
    nameKz: 'Қызылқарағат лимонады',
    nameRu: 'Малиновый лимонад',
    price: 1000,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'lemonades'
  },
  // Бабл-ти (Bubble Tea)
  {
    id: 40,
    name: 'Classic Bubble Tea',
    nameKz: 'Классикалық бабл-ти',
    nameRu: 'Классический бабл-ти',
    price: 1200,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  {
    id: 41,
    name: 'Taro Bubble Tea',
    nameKz: 'Таро бабл-ти',
    nameRu: 'Бабл-ти Таро',
    price: 1300,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  {
    id: 42,
    name: 'Matcha Bubble Tea',
    nameKz: 'Матча бабл-ти',
    nameRu: 'Бабл-ти Матча',
    price: 1350,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  {
    id: 43,
    name: 'Strawberry Bubble Tea',
    nameKz: 'Құлпынай бабл-ти',
    nameRu: 'Клубничный бабл-ти',
    price: 1250,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  {
    id: 44,
    name: 'Mango Bubble Tea',
    nameKz: 'Манго бабл-ти',
    nameRu: 'Манговый бабл-ти',
    price: 1250,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  {
    id: 45,
    name: 'Brown Sugar Bubble Tea',
    nameKz: 'Қоңыр қант бабл-ти',
    nameRu: 'Бабл-ти с коричневым сахаром',
    price: 1300,
    image: 'https://images.pexels.com/photos/4109997/pexels-photo-4109997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bubble-tea'
  },
  // Фрештер (Fresh Juices)
  {
    id: 50,
    name: 'Orange Fresh',
    nameKz: 'Апельсин фрешы',
    nameRu: 'Апельсиновый фреш',
    price: 1000,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 51,
    name: 'Apple Fresh',
    nameKz: 'Алма фрешы',
    nameRu: 'Яблочный фреш',
    price: 950,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 52,
    name: 'Carrot Fresh',
    nameKz: 'Сәбіз фрешы',
    nameRu: 'Морковный фреш',
    price: 900,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 53,
    name: 'Watermelon Fresh',
    nameKz: 'Қарбыз фрешы',
    nameRu: 'Арбузный фреш',
    price: 1100,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 54,
    name: 'Pomegranate Fresh',
    nameKz: 'Анар фрешы',
    nameRu: 'Гранатовый фреш',
    price: 1200,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 55,
    name: 'Grapefruit Fresh',
    nameKz: 'Грейпфрут фрешы',
    nameRu: 'Грейпфрутовый фреш',
    price: 1050,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  {
    id: 56,
    name: 'Multi Fruit Fresh',
    nameKz: 'Аралас жеміс фрешы',
    nameRu: 'Мультифруктовый фреш',
    price: 1150,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'fresh'
  },
  // Мороженое (Ice Cream)
  {
    id: 60,
    name: 'Vanilla Ice Cream',
    nameKz: 'Ванильді мороженое',
    nameRu: 'Ванильное мороженое',
    price: 800,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 61,
    name: 'Chocolate Ice Cream',
    nameKz: 'Шоколадты мороженое',
    nameRu: 'Шоколадное мороженое',
    price: 850,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 62,
    name: 'Strawberry Ice Cream',
    nameKz: 'Құлпынай мороженое',
    nameRu: 'Клубничное мороженое',
    price: 850,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 63,
    name: 'Cookies & Cream',
    nameKz: 'Печенье мен крем',
    nameRu: 'Печенье и крем',
    price: 900,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 64,
    name: 'Caramel Ice Cream',
    nameKz: 'Карамельді мороженое',
    nameRu: 'Карамельное мороженое',
    price: 900,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 65,
    name: 'Mint Chocolate Chip',
    nameKz: 'Жаңжабүл шоколад',
    nameRu: 'Мятное с шоколадом',
    price: 950,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  {
    id: 66,
    name: 'Pistachio Ice Cream',
    nameKz: 'Писташка мороженое',
    nameRu: 'Фисташковое мороженое',
    price: 1000,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'ice-cream'
  },
  // Десерттер (Desserts)
  {
    id: 70,
    name: 'Tiramisu',
    nameKz: 'Тирамису',
    nameRu: 'Тирамису',
    price: 1500,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 71,
    name: 'Cheesecake',
    nameKz: 'Чизкейк',
    nameRu: 'Чизкейк',
    price: 1400,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 72,
    name: 'Chocolate Cake',
    nameKz: 'Шоколадты торт',
    nameRu: 'Шоколадный торт',
    price: 1600,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 73,
    name: 'Red Velvet Cake',
    nameKz: 'Қызыл бархат торт',
    nameRu: 'Красный бархат',
    price: 1700,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 74,
    name: 'Macarons',
    nameKz: 'Макарондар',
    nameRu: 'Макароны',
    price: 1200,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 75,
    name: 'Brownie',
    nameKz: 'Брауни',
    nameRu: 'Брауни',
    price: 1000,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 76,
    name: 'Eclair',
    nameKz: 'Эклер',
    nameRu: 'Эклер',
    price: 800,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 77,
    name: 'Chocolate Mousse',
    nameKz: 'Шоколадты мусс',
    nameRu: 'Шоколадный мусс',
    price: 1300,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
  {
    id: 78,
    name: 'Caramel Flan',
    nameKz: 'Карамельді флан',
    nameRu: 'Карамельный флан',
    price: 1100,
    image: 'https://images.pexels.com/photos/7474253/pexels-photo-7474253.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts'
  },
];

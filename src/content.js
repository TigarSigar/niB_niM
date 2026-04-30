import fonImage from '../fon.png';
import brandIcon from '../icon.png';
import mobilographImage from '../mobilograph.png';
import photographerImage from '../photographer.png';
import djImage from '../dj.PNG';
import musicPhoto from './assets/toast-night.webp';
import gamePhoto from './assets/event-collage.webp';
import confettiPhoto from './assets/party-confetti.webp';

export const siteContent = {
  brand: {
    name: 'НиБНиМ',
    logo: brandIcon,
    logoAlt: 'НиБНиМ развлекательное шоу',
  },
  contacts: {
    phone: '+7 (999) 123-45-67',
    telegram: '@nibnim_show',
    instagram: '@nibnim_show',
    max: '@nibnim_show',
  },
  headerCta: {
    label: 'Заказать шоу',
    href: '#order',
  },
  navigation: [
    { label: 'О шоу', href: '#about' },
    { label: 'Форматы', href: '#formats' },
    { label: 'Пакеты', href: '#packages' },
    { label: 'Поводы', href: '#occasions' },
    { label: 'Услуги', href: '#services' },
    { label: 'Контакты', href: '#order' },
  ],
  hero: {
    titleLead: 'НИ Б НИ М —',
    titleAccent: 'развлекательное шоу',
    titleAfter: 'для вашего праздника!',
    subtitle:
      'Яркий выездной формат с музыкой, играми, эмоциями и интерактивом для корпоративов, дней рождения, свадеб и частных вечеринок.',
    promo: '-10% на первый заказ',
    background: fonImage,
    logo: brandIcon,
    logoAlt: 'НиБНиМ',
    advantages: [
      {
        icon: 'map',
        title: 'Приедем',
        text: 'на любую локацию',
      },
      {
        icon: 'flash',
        title: 'Сделаем праздник ярче',
        text: 'без лишних хлопот',
      },
      {
        icon: 'star',
        title: 'Наш главный плюс',
        text: 'мы приезжаем со своим оборудованием',
      },
    ],
  },
  aboutShow: {
    id: 'about',
    title: 'Что такое НиБНиМ?',
    text:
      'НиБНиМ — это больше, чем шоу. Это яркий микс музыки, игр, эмоций и интерактива, который вовлекает каждого гостя.',
    items: [
      { icon: 'music', title: 'Музыка и драйв', text: 'ритм, песни и живой азарт' },
      { icon: 'game', title: 'Игры и квизы', text: 'понятные задания для всех гостей' },
      { icon: 'smile', title: 'Эмоции и общение', text: 'легкая атмосфера без неловких пауз' },
      { icon: 'team', title: 'Профессиональная команда', text: 'ведущие держат темп вечера' },
    ],
  },
  showFormats: {
    id: 'formats',
    title: 'Форматы шоу',
    items: [
      {
        title: 'Солянка',
        tone: 'red',
        icon: 'music',
        image: confettiPhoto,
        imageAlt: 'Гости на веселом мероприятии с конфетти',
        description:
          'Универсальный формат: музыка, испытания в стиле нейроигр и квизы для компании любого возраста.',
        benefits: [
          'Адаптация под возраст и аудиторию',
          'Постоянная динамика без длинных пауз',
          'Подходит для любого повода',
          'Легко вовлекает даже спокойных гостей',
        ],
      },
      {
        title: 'Муззамес',
        tone: 'orange',
        icon: 'bars',
        image: musicPhoto,
        imageAlt: 'Гости поднимают бокалы на музыкальном вечере',
        description:
          'Полностью музыкальный формат: угадай мелодию, караоке, эрудиция и атмосфера концерта.',
        benefits: [
          'Создает энергичный ритм и атмосферу',
          'Объединяет гостей через музыку',
          'Подходит для танцевального вечера',
          'Можно настроить плейлист под событие',
        ],
      },
      {
        title: 'Неигры',
        tone: 'yellow',
        icon: 'dice',
        image: gamePhoto,
        imageAlt: 'Гости праздника участвуют в интерактиве',
        description:
          'Шоу на основе простых, но азартных испытаний на ловкость, внимание и командную работу.',
        benefits: [
          'Ловкость и внимание вместо сложных правил',
          'Командная работа и здоровый азарт',
          'Мощный эмоциональный накал',
          'Подходит для разных уровней активности',
        ],
      },
    ],
  },
  packages: {
    id: 'packages',
    title: 'Пакеты шоу',
    promo: {
      title: '-10%',
      text: 'на первый заказ под любой формат',
      note: 'Сделайте ваш первый заказ выгоднее',
    },
    items: [
      {
        title: 'Базовый',
        price: '45 000 ₽',
        icon: 'star',
        features: [
          '2 часа шоу',
          'Ведущий',
          'Музыкальное оборудование',
          'Базовые игры и квизы',
          'Монтаж и подбор музыки',
        ],
      },
      {
        title: 'Оптимальный',
        price: '65 000 ₽',
        badge: 'Выбор клиентов',
        featured: true,
        icon: 'like',
        features: [
          '3 часа шоу',
          'Ведущий и DJ',
          'Профессиональный звук и свет',
          'Все форматы игр и квизов',
          'Индивидуальный сценарий',
          'Фотозона или 30 фото',
        ],
      },
      {
        title: 'Премиум',
        price: '95 000 ₽',
        icon: 'diamond',
        features: [
          '4-5 часов шоу',
          'Ведущий, DJ и техподдержка',
          'Премиальный звук, свет и экран',
          'Все форматы и спецэффекты',
          'Индивидуальный сценарий',
          'Трансфер по городу в подарок',
        ],
      },
    ],
  },
  occasions: {
    id: 'occasions',
    title: 'Для любого повода',
    items: [
      { label: 'День рождения', icon: 'cake' },
      { label: 'Корпоратив', icon: 'briefcase' },
      { label: 'Свадьба', icon: 'rings' },
      { label: 'Выпускной', icon: 'graduation' },
      { label: 'Юбилей', icon: 'trophy' },
      { label: 'Вечеринка', icon: 'party' },
      { label: 'Презентация', icon: 'screen' },
      { label: 'Другие события', icon: 'spark' },
    ],
  },
  services: {
    id: 'services',
    title: 'Услуги',
    items: [
      {
        title: 'Мобилограф',
        price: '2500 ₽ / 1 час',
        description:
          'Вы получите короткий ролик с самыми яркими моментами шоу уже в удобном мобильном формате.',
        visual: 'phone',
        image: mobilographImage,
        imageAlt: 'Мобилограф снимает видео на телефон',
      },
      {
        title: 'Фотограф',
        price: '3500 ₽ / 1 час',
        description:
          'Снимет гостей, эмоции и ключевые эпизоды вечера, чтобы праздник остался в фотографиях.',
        visual: 'camera',
        image: photographerImage,
        imageAlt: 'Фотограф снимает праздник',
      },
      {
        title: 'Диджей',
        price: '3000 ₽ / 1 час',
        description:
          'Поддержит музыкальную атмосферу до и после шоу, чтобы вечер продолжался без пауз.',
        visual: 'dj',
        image: djImage,
        imageAlt: 'Диджей за пультом',
      },
    ],
  },
  order: {
    id: 'order',
    title: 'Готовы зажечь ваш праздник?',
    text:
      'Оставьте заявку, и мы свяжемся с вами, чтобы подобрать формат, длительность и удобный сценарий под ваше событие.',
    formats: ['Солянка', 'Муззамес', 'Неигры', 'Не уверен, нужна консультация'],
  },
};

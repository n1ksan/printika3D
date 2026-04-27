import type { NavLink, Service, PortfolioItem, Material, HowItWorksStep } from './types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Услуги',          href: '#services'     },
  { label: 'Портфолио',       href: '#portfolio'    },
  { label: 'Как мы работаем', href: '#how-it-works' },
  { label: 'Материалы',       href: '#materials'    },
  { label: 'О студии',        href: '#about'        },
  { label: 'Контакты',        href: '#contact'      },
]

export const SERVICES: Service[] = [
  {
    id: 'prototyping',
    icon: 'Layers',
    title: 'Прототипирование',
    description: 'Быстрое создание функциональных прототипов для проверки идей и конструктивных решений.',
  },
  {
    id: 'serial',
    icon: 'Package',
    title: 'Серийное производство',
    description: 'Тиражирование деталей с соблюдением точности и однородности каждой партии.',
  },
  {
    id: 'custom',
    icon: 'Sparkles',
    title: 'Кастомные изделия',
    description: 'Уникальные изделия по вашим эскизам и 3D-файлам: от сувениров до функциональных деталей.',
  },
  {
    id: 'postprocessing',
    icon: 'Paintbrush',
    title: 'Постобработка',
    description: 'Шлифовка, грунтовка, покраска, склейка — финишная обработка до готового продукта.',
  },
]

export const PORTFOLIO_CATEGORIES = [
  'Все', 'Прототипы', 'Декор', 'Механика', 'Архитектура', 'Медицина',
] as const

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1,  title: 'Корпус для электроники',   category: 'Прототипы',   imageSrc: 'https://picsum.photos/seed/printika1/800/600',  imageAlt: 'Корпус для электроники' },
  { id: 2,  title: 'Декоративная ваза',         category: 'Декор',       imageSrc: 'https://picsum.photos/seed/printika2/800/600',  imageAlt: 'Декоративная ваза' },
  { id: 3,  title: 'Шестерня редуктора',        category: 'Механика',    imageSrc: 'https://picsum.photos/seed/printika3/800/600',  imageAlt: 'Шестерня редуктора' },
  { id: 4,  title: 'Макет здания',              category: 'Архитектура', imageSrc: 'https://picsum.photos/seed/printika4/800/600',  imageAlt: 'Макет здания' },
  { id: 5,  title: 'Медицинский зажим',         category: 'Медицина',    imageSrc: 'https://picsum.photos/seed/printika5/800/600',  imageAlt: 'Медицинский зажим' },
  { id: 6,  title: 'Кронштейн крепления',       category: 'Механика',    imageSrc: 'https://picsum.photos/seed/printika6/800/600',  imageAlt: 'Кронштейн крепления' },
  { id: 7,  title: 'Настольный органайзер',     category: 'Декор',       imageSrc: 'https://picsum.photos/seed/printika7/800/600',  imageAlt: 'Настольный органайзер' },
  { id: 8,  title: 'Прототип дрона',            category: 'Прототипы',   imageSrc: 'https://picsum.photos/seed/printika8/800/600',  imageAlt: 'Прототип дрона' },
  { id: 9,  title: 'Архитектурный макет',       category: 'Архитектура', imageSrc: 'https://picsum.photos/seed/printika9/800/600',  imageAlt: 'Архитектурный макет' },
]

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Заявка',
    description: 'Опишите задачу или загрузите готовый 3D-файл — ответим в течение 2 часов.',
  },
  {
    step: 2,
    title: 'Подготовка модели',
    description: 'Проверяем файл, при необходимости дорабатываем геометрию и согласовываем.',
  },
  {
    step: 3,
    title: 'Печать',
    description: 'Запускаем производство. Сроки — от 1 рабочего дня в зависимости от сложности.',
  },
  {
    step: 4,
    title: 'Доставка',
    description: 'Упаковываем и доставляем курьером или через транспортную компанию.',
  },
]

export const MATERIALS: Material[] = [
  {
    name: 'PLA',
    color: '#3b9fd4',
    tagline: 'Биоразлагаемый, точный',
    description: 'Идеален для прототипов и декора. Лёгкий в обработке, широкая палитра цветов.',
  },
  {
    name: 'ABS',
    color: '#2d5f7c',
    tagline: 'Прочный, термостойкий',
    description: 'Для функциональных деталей с нагрузкой. Хорошо шлифуется и красится.',
  },
  {
    name: 'PETG',
    color: '#5bc4e8',
    tagline: 'Прочный + гибкий',
    description: 'Лучший баланс прочности и ударостойкости. Химически стоек.',
  },
  {
    name: 'Смолы',
    color: '#1a2e3b',
    tagline: 'Высочайшая детализация',
    description: 'Фотополимерные смолы для ювелирных изделий. Разрешение до 25 мкм.',
  },
]

export const STATS = [
  { value: '500+', label: 'заказов выполнено' },
  { value: '3',    label: 'промышленных принтера' },
  { value: '2021', label: 'год основания' },
  { value: '24ч',  label: 'среднее время ответа' },
]

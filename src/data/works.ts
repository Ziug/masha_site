import work01 from '../assets/tattoos/work-01-thorny-lilies.jpg';
import work01Card from '../assets/tattoos/optimized/work-01-thorny-lilies-card.webp';
import work01Thumb from '../assets/tattoos/optimized/work-01-thorny-lilies-thumb.webp';

import work02 from '../assets/tattoos/work-02-thorny-shoulder.jpg';
import work02Card from '../assets/tattoos/optimized/work-02-thorny-shoulder-card.webp';
import work02Thumb from '../assets/tattoos/optimized/work-02-thorny-shoulder-thumb.webp';

import work03 from '../assets/tattoos/work-03-braided-heart.jpg';
import work03Card from '../assets/tattoos/optimized/work-03-braided-heart-card.webp';
import work03Thumb from '../assets/tattoos/optimized/work-03-braided-heart-thumb.webp';

import work04 from '../assets/tattoos/work-04-engraved-revolver.jpg';
import work04Card from '../assets/tattoos/optimized/work-04-engraved-revolver-card.webp';
import work04Thumb from '../assets/tattoos/optimized/work-04-engraved-revolver-thumb.webp';

import work05 from '../assets/tattoos/work-05.jpg';
import work05Card from '../assets/tattoos/optimized/work-05-card.webp';
import work05Thumb from '../assets/tattoos/optimized/work-05-thumb.webp';

import work06 from '../assets/tattoos/work-06.jpg';
import work06Card from '../assets/tattoos/optimized/work-06-card.webp';
import work06Thumb from '../assets/tattoos/optimized/work-06-thumb.webp';

import work07 from '../assets/tattoos/work-07.jpg';
import work07Card from '../assets/tattoos/optimized/work-07-card.webp';
import work07Thumb from '../assets/tattoos/optimized/work-07-thumb.webp';

import work08 from '../assets/tattoos/work-08.jpg';
import work08Card from '../assets/tattoos/optimized/work-08-card.webp';
import work08Thumb from '../assets/tattoos/optimized/work-08-thumb.webp';

import work09 from '../assets/tattoos/work-09.jpg';
import work09Card from '../assets/tattoos/optimized/work-09-card.webp';
import work09Thumb from '../assets/tattoos/optimized/work-09-thumb.webp';

export type WorkCategory = 'botanical' | 'ornamental' | 'graphic' | 'illustrative';

export interface TattooWork {
  id: string;
  title: string;
  image: string;
  card?: string;
  thumb?: string;
  width?: number;
  height?: number;
  alt: string;
  placement: string;
  category: WorkCategory;
  technique?: string;
  note?: string;
  /** Укажите `true`, когда фото показывает зажившую татуировку */
  healed?: boolean;
  /** Примерный размер работы, например '10–15 см' */
  approxSize?: string;
  aspect?: 'portrait' | 'square' | 'landscape';
  featured?: boolean;
  /** CSS object-position for subtle focal framing, e.g. '50% 35%' */
  objectPosition?: string;
  /** Optional gentle zoom-crop (e.g. 1.06) to soften background studio edges */
  cropScale?: number;
}

export interface BookingReference {
  kind: 'work' | 'flash';
  id: string;
  title: string;
  placement?: string;
  approxSize?: string;
  price?: string;
  thumb?: string;
}

export { FLASH_PREVIEW, WARM_LEAD_META } from './flashes';
export type { FlashItem, FlashStatus, WarmLeadMeta } from './flashes';

/**
 * Избранные работы
 *
 * Добавить новую работу за 30 секунд:
 * 1. Положите фото в `src/assets/tattoos/` и импортируйте выше.
 * 2. Добавьте новый объект в массив `WORKS` ниже.
 * 3. Если фото зажившей татуировки — добавьте `healed: true`.
 *    При желании укажите примерный размер, например `approxSize: '10–15 см'`.
 */
export const WORKS: TattooWork[] = [
  {
    id: 'thorny-lilies',
    title: 'Дикие лилии и шипы',
    image: work01,
    card: work01Card,
    thumb: work01Thumb,
    width: 760,
    height: 1013,
    alt: 'Ботаническая татуировка с тёмными лилиями и шипастыми ветвями на бедре',
    placement: 'Бедро',
    category: 'botanical',
    technique: 'Тонкий контур и мягкий випшейдинг',
    note: 'Тёмные лилии и органичные шипастые ветви по естественной линии бедра.',
    aspect: 'portrait',
    featured: true,
    objectPosition: '54% 52%',
    cropScale: 1.06,
  },
  {
    id: 'crimson-waist-ornament',
    title: 'Симметрия в чёрном и алом',
    image: work09,
    card: work09Card,
    thumb: work09Thumb,
    width: 760,
    height: 570,
    alt: 'Симметричный органичный орнамент с чёрными и красными линиями по бокам талии',
    placement: 'Талия и живот',
    category: 'ornamental',
    technique: 'Органичный орнамент с красным акцентом',
    note: 'Парные линии по контуру талии с тонким вплетением алого пигмента.',
    aspect: 'landscape',
    featured: true,
    objectPosition: '50% 62%',
  },
  {
    id: 'thorny-shoulder-wrap',
    title: 'Шипастый орнамент',
    image: work02,
    card: work02Card,
    thumb: work02Thumb,
    width: 748,
    height: 988,
    alt: 'Органичный шипастый блэкворк-орнамент на плече и руке',
    placement: 'Плечо и рука',
    category: 'ornamental',
    technique: 'Органичный блэкворк по анатомии',
    note: 'Шипастые линии, собранные по движению плеча с чистым негативным пространством.',
    aspect: 'portrait',
    featured: true,
    objectPosition: '50% 45%',
  },
  {
    id: 'gothic-neck-sigil',
    title: 'Шипы и готика',
    image: work05,
    card: work05Card,
    thumb: work05Thumb,
    width: 760,
    height: 570,
    alt: 'Контрастный шипастый орнамент и готический леттеринг на шее и груди',
    placement: 'Шея и грудь',
    category: 'ornamental',
    technique: 'Плотный блэкворк и готический леттеринг',
    note: 'Симметричный блэкворк по линиям ключиц и шеи с готической надписью.',
    aspect: 'landscape',
    objectPosition: '52% 54%',
  },
  {
    id: 'cathedral-armband',
    title: 'Готический браслет',
    image: work07,
    card: work07Card,
    thumb: work07Thumb,
    width: 760,
    height: 570,
    alt: 'Тонкий орнаментальный браслет с готическим силуэтом и вертикальной осью на плече',
    placement: 'Плечо',
    category: 'graphic',
    technique: 'Тонкая геометрия и микро-графика',
    note: 'Орнаментальный круг и силуэт собора, собранные вокруг руки тонкой линией.',
    aspect: 'landscape',
    objectPosition: '42% 48%',
  },
  {
    id: 'braided-heart',
    title: 'Плетёное сердце',
    image: work03,
    card: work03Card,
    thumb: work03Thumb,
    width: 760,
    height: 1013,
    alt: 'Тёмная графическая татуировка с выразительными лицами внутри сердца из кос на ноге',
    placement: 'Нога',
    category: 'graphic',
    technique: 'Тонкая графика и точечное затенение',
    note: 'Графическая работа с плотным контрастом и деликатным точечным штрихом.',
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    id: 'walle-touch',
    title: 'Валли и прикосновение',
    image: work06,
    card: work06Card,
    thumb: work06Thumb,
    width: 760,
    height: 1013,
    alt: 'Графическая татуировка с Валли и тянущейся рукой на предплечье',
    placement: 'Предплечье',
    category: 'illustrative',
    technique: 'Тонкая графика и дотворк',
    note: 'Нежная графическая миниатюра с мягкой штриховкой на предплечье.',
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    id: 'engraved-revolver',
    title: 'Гравюрный револьвер',
    image: work04,
    card: work04Card,
    thumb: work04Thumb,
    width: 760,
    height: 1013,
    alt: 'Гравюрная татуировка с винтажным револьвером и орнаментальной надписью на плече',
    placement: 'Плечо',
    category: 'illustrative',
    technique: 'Гравюрная штриховка и леттеринг',
    note: 'Винтажная гравюрная фактура в паре с индивидуальным леттерингом.',
    aspect: 'portrait',
    objectPosition: '50% 46%',
  },
  {
    id: 'blackwork-skull',
    title: 'Череп и кости',
    image: work08,
    card: work08Card,
    thumb: work08Thumb,
    width: 760,
    height: 570,
    alt: 'Плотная чёрная графика с черепом и скрещёнными костями на спине',
    placement: 'Спина',
    category: 'graphic',
    technique: 'Плотный блэкворк',
    note: 'Лаконичный плотный блэкворк с чистым силуэтом по центру спины.',
    aspect: 'landscape',
    objectPosition: '56% 58%',
  },
];

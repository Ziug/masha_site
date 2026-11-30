import work01 from '../assets/tattoos/work-01-thorny-lilies.jpg';
import work02 from '../assets/tattoos/work-02-thorny-shoulder.jpg';
import work03 from '../assets/tattoos/work-03-braided-heart.jpg';
import work04 from '../assets/tattoos/work-04-engraved-revolver.jpg';

export type WorkCategory = 'botanical' | 'ornamental' | 'graphic' | 'illustrative';

export interface TattooWork {
  id: string;
  title: string;
  image: string;
  alt: string;
  placement: string;
  category: WorkCategory;
  technique?: string;
  note?: string;
  aspect?: 'portrait' | 'square' | 'landscape';
  featured?: boolean;
  /** CSS object-position for subtle focal framing, e.g. '50% 35%' */
  objectPosition?: string;
  /** Optional gentle zoom-crop (e.g. 1.06) to soften background studio edges */
  cropScale?: number;
}

/**
 * Избранные работы
 *
 * Добавить новую работу за 30 секунд:
 * 1. Положите фото в `src/assets/tattoos/` и импортируйте выше.
 * 2. Добавьте новый объект в массив `WORKS` ниже.
 *
 * Раскладка автоматически балансирует любое количество работ (от 4 до 12+)
 * без пустых карточек, а фильтры по стилю появятся сами при 7+ работах.
 */
export const WORKS: TattooWork[] = [
  {
    id: 'thorny-lilies',
    title: 'Дикие лилии и шипы',
    image: work01,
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
    id: 'thorny-shoulder-wrap',
    title: 'Шипастый орнамент',
    image: work02,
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
    id: 'braided-heart',
    title: 'Плетёное сердце',
    image: work03,
    alt: 'Тёмная графическая татуировка с выразительными лицами внутри сердца из кос',
    placement: 'Внутренняя сторона руки',
    category: 'graphic',
    technique: 'Тонкая графика и точечное затенение',
    note: 'Графическая работа с плотным контрастом и деликатным точечным штрихом.',
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    id: 'engraved-revolver',
    title: 'Гравюрный револьвер',
    image: work04,
    alt: 'Гравюрная татуировка с винтажным револьвером и орнаментальной надписью на плече',
    placement: 'Плечо',
    category: 'illustrative',
    technique: 'Гравюрная штриховка и леттеринг',
    note: 'Винтажная гравюрная фактура в паре с индивидуальным леттерингом.',
    aspect: 'portrait',
    objectPosition: '50% 46%',
  },
];

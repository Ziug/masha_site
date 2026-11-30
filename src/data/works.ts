import work01 from '../assets/tattoos/work-01-thorny-lilies.jpg';
import work02 from '../assets/tattoos/work-02-thorny-shoulder.jpg';
import work03 from '../assets/tattoos/work-03-braided-heart.jpg';
import work04 from '../assets/tattoos/work-04-engraved-revolver.jpg';
import type { Locale } from '../config/siteConfig';

export type WorkCategory = 'botanical' | 'ornamental' | 'graphic' | 'illustrative';

export interface TattooWork {
  id: string;
  indexLabel?: string;
  title: Record<Locale, string>;
  image: string;
  alt: Record<Locale, string>;
  placement: Record<Locale, string>;
  category: WorkCategory;
  technique?: Record<Locale, string>;
  note?: Record<Locale, string>;
  aspect?: 'portrait' | 'square' | 'landscape';
  featured?: boolean;
  /** CSS object-position for subtle focal framing, e.g. '50% 35%' */
  objectPosition?: string;
  /** Optional gentle zoom-crop (e.g. 1.06) to soften background studio edges */
  cropScale?: number;
}

/**
 * Selected Works Archive
 *
 * Adding a new tattoo takes ~30 seconds:
 * 1. Drop your photo into `src/assets/tattoos/` and import it above.
 * 2. Append a new object to `WORKS` below.
 *
 * The editorial 12-column layout automatically balances any count (4 to 12+ works)
 * with zero orphan cards, and category filter pills appear automatically at 7+ works.
 */
export const WORKS: TattooWork[] = [
  {
    id: 'thorny-lilies',
    title: {
      en: 'Wild Lilies & Thorns',
      ru: 'Дикие лилии и шипы',
    },
    image: work01,
    alt: {
      en: 'Botanical blackwork tattoo of dark lilies entwined with thorny cyber-sigilism stems on the outer thigh',
      ru: 'Ботаническая татуировка с тёмными лилиями и шипастыми ветвями на бедре',
    },
    placement: {
      en: 'Outer Thigh',
      ru: 'Бедро',
    },
    category: 'botanical',
    technique: {
      en: 'Fine line & soft whip shading',
      ru: 'Тонкий контур и мягкий випшейдинг',
    },
    note: {
      en: 'Dark botanical lilies woven through organic thorny stems, shaped along the natural curve of the thigh.',
      ru: 'Тёмные лилии, сплетённые с органичными шипастыми ветвями по естественной линии бедра.',
    },
    aspect: 'portrait',
    featured: true,
    objectPosition: '54% 52%',
    cropScale: 1.06,
  },
  {
    id: 'thorny-shoulder-wrap',
    title: {
      en: 'Thorny Sigil Wrap',
      ru: 'Шипастый орнамент',
    },
    image: work02,
    alt: {
      en: 'Organic thorny blackwork ornament wrapping across the shoulder and upper arm',
      ru: 'Органичный шипастый блэкворк-орнамент на плече и предплечье',
    },
    placement: {
      en: 'Shoulder & Upper Arm',
      ru: 'Плечо и рука',
    },
    category: 'ornamental',
    technique: {
      en: 'Freehand-fitted organic blackwork',
      ru: 'Органичный блэкворк по анатомии',
    },
    note: {
      en: 'Sculptural thorny tendrils drawn to follow the collarbone and shoulder movement with crisp negative space.',
      ru: 'Скульптурные шипастые линии, собранные по движению плеча с чистым негативным пространством.',
    },
    aspect: 'portrait',
    featured: true,
    objectPosition: '50% 45%',
  },
  {
    id: 'braided-heart',
    title: {
      en: 'Braided Heart Study',
      ru: 'Плетёное сердце',
    },
    image: work03,
    alt: {
      en: 'Dark graphic blackwork tattoo of expressive faces framed inside a braided-hair heart silhouette',
      ru: 'Тёмная графическая татуировка с выразительными лицами внутри сердца из кос',
    },
    placement: {
      en: 'Inner Arm',
      ru: 'Внутренняя сторона руки',
    },
    category: 'graphic',
    technique: {
      en: 'Fine linework & stipple contrast',
      ru: 'Тонкая графика и точечное затенение',
    },
    note: {
      en: 'Dark manga-inspired graphic study enclosed in a braided-hair heart, balancing dense ink with delicate stippling.',
      ru: 'Тёмная графическая работа с плотным контрастом и деликатным точечным штрихом.',
    },
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    id: 'engraved-revolver',
    title: {
      en: 'Engraved Revolver & Script',
      ru: 'Гравюрный револьвер',
    },
    image: work04,
    alt: {
      en: 'Engraved vintage revolver tattoo paired with ornate custom lettering on the upper arm',
      ru: 'Гравюрная татуировка с винтажным револьвером и орнаментальной надписью на плече',
    },
    placement: {
      en: 'Upper Arm',
      ru: 'Плечо',
    },
    category: 'illustrative',
    technique: {
      en: 'Etched hatching & custom lettering',
      ru: 'Гравюрная штриховка и леттеринг',
    },
    note: {
      en: 'Vintage engraved steel texture paired with bespoke ornamental script, built with fine hatching.',
      ru: 'Винтажная гравюрная фактура в паре с индивидуальным орнаментальным леттерингом.',
    },
    aspect: 'portrait',
    objectPosition: '50% 46%',
  },
];

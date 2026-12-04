import { SITE_CONFIG } from './config/siteConfig';
import { CARE_FAQ, CONTACTS_FAQ, PRICES_FAQ, type FaqItem } from './data/faqs';
import { GUIDES_DATA, type GuideSlug } from './data/guides';
import { PLACEMENTS_DATA, type PlacementSlug } from './data/placements';
import { STYLES_DATA } from './data/styles';

export type StyleSlug = 'botanika' | 'cvety' | 'ornament' | 'grafika' | 'gravyura' | 'gotika';

export type RouteId =
  | 'home'
  | 'works'
  | 'style-botanika'
  | 'style-cvety'
  | 'style-ornament'
  | 'style-grafika'
  | 'style-gravyura'
  | 'style-gotika'
  | 'mesta-na-bedre'
  | 'mesta-na-pleche'
  | 'mesta-na-ruke'
  | 'mesta-na-shee'
  | 'guides'
  | 'guide-kak-sdelat-tatu'
  | 'guide-bolno-li-delat-tatu'
  | 'guide-zazhivlenie-tatu-po-dnyam'
  | 'guide-znachenie-tatu-cvetov'
  | 'guide-skolko-stoit-tatu'
  | 'prices'
  | 'care'
  | 'about'
  | 'contacts'
  | 'privacy'
  | 'terms';

export interface RouteMeta {
  id: RouteId;
  path: string;
  /** Exact visible H1 heading on this route (keeps JSON-LD aligned with visible content) */
  h1: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  breadcrumbName: string;
  parentPath?: string;
  styleSlug?: StyleSlug;
  placementSlug?: PlacementSlug;
  guideSlug?: GuideSlug;
  buildJsonLd: () => Record<string, unknown>;
}

export const SITE_ORIGIN = 'https://mashkettattoo.ru';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-cover.jpg`;

const STUDIO_ID = `${SITE_ORIGIN}/#studio`;
const ARTIST_ID = `${SITE_ORIGIN}/#artist`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const SHARED_SAME_AS = [
  SITE_CONFIG.socials.telegramUrl,
  SITE_CONFIG.socials.instagramUrl,
  ...(SITE_CONFIG.socials.telegramChannelUrl ? [SITE_CONFIG.socials.telegramChannelUrl] : []),
];

function studioEntity(includeDescription = true) {
  return {
    '@type': 'TattooParlor',
    '@id': STUDIO_ID,
    name: SITE_CONFIG.brandName,
    alternateName: ['Маша', 'Тату Маша', 'Машкет Тату', 'mashkettattoo'],
    url: `${SITE_ORIGIN}/`,
    image: OG_IMAGE_URL,
    ...(includeDescription
      ? {
          description:
            'Тату-мастер Маша в Санкт-Петербурге (м. Достоевская, Владимирская, Лиговский проспект): ботанический блэкворк, цветочные тату, органичный орнамент, готическая графика и гравюра. Приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот».',
        }
      : {}),
    priceRange: 'от 4 000 ₽',
    hasMap: SITE_CONFIG.studio.yandexMapsUrl,
    address: {
      '@type': 'PostalAddress',
      postalCode: SITE_CONFIG.studio.postalCode,
      streetAddress: SITE_CONFIG.studio.streetAddress,
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.city,
      addressCountry: 'RU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.studio.geo.latitude,
      longitude: SITE_CONFIG.studio.geo.longitude,
    },
    containedInPlace: {
      '@type': 'Place',
      name: SITE_CONFIG.studio.spaceName,
      hasMap: SITE_CONFIG.studio.yandexMapsUrl,
    },
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
    sameAs: SHARED_SAME_AS,
  };
}

function artistEntity() {
  return {
    '@type': 'Person',
    '@id': ARTIST_ID,
    name: SITE_CONFIG.artistName,
    alternateName: [SITE_CONFIG.brandName, 'mashhket'],
    jobTitle: 'Тату-мастер',
    url: `${SITE_ORIGIN}/about/`,
    worksFor: { '@id': STUDIO_ID },
    sameAs: SHARED_SAME_AS,
  };
}

function websiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: SITE_CONFIG.brandName,
    alternateName: `Тату-мастер ${SITE_CONFIG.artistName}`,
    inLanguage: 'ru-RU',
    publisher: { '@id': STUDIO_ID },
  };
}

function buildBreadcrumb(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildFaqNode(url: string, items: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    inLanguage: 'ru-RU',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function buildArticleNode(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@type': 'Article',
    '@id': `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: OG_IMAGE_URL,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: 'ru-RU',
    author: { '@id': ARTIST_ID },
    publisher: { '@id': STUDIO_ID },
    mainEntityOfPage: { '@id': `${opts.url}#webpage` },
  };
}

function buildSubpageGraph(opts: {
  path: string;
  h1: string;
  description: string;
  breadcrumbItems: Array<{ name: string; url: string }>;
  pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage';
  faqItems?: readonly FaqItem[];
  extraNodes?: Array<Record<string, unknown>>;
}): Record<string, unknown> {
  const url = `${SITE_ORIGIN}${opts.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      studioEntity(false),
      websiteEntity(),
      {
        '@type': opts.pageType ?? 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: opts.h1,
        headline: opts.h1,
        description: opts.description,
        inLanguage: 'ru-RU',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': STUDIO_ID },
      },
      buildBreadcrumb(opts.breadcrumbItems),
      ...(opts.faqItems && opts.faqItems.length > 0 ? [buildFaqNode(url, opts.faqItems)] : []),
      ...(opts.extraNodes ?? []),
    ],
  };
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    path: '/',
    h1: 'Ботаника, орнамент и тихая графика',
    title: 'Тату в СПб — Машкет | Ботаника, орнамент и графика',
    description:
      'Тату-мастер Маша в СПб (м. Достоевская): ботаника, цветы, шипастый орнамент, готика и гравюра от 4 000 ₽. Запись в Telegram.',
    canonical: `${SITE_ORIGIN}/`,
    ogTitle: 'Тату в СПб — Машкет | Ботаника, орнамент и графика',
    ogDescription:
      'Ботанический блэкворк, органичный орнамент и тонкая графика в СПб у м. Достоевская. Приватная работа один на один, цены от 4 000 ₽.',
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbName: 'Главная',
    buildJsonLd: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        studioEntity(),
        artistEntity(),
        websiteEntity(),
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}/#webpage`,
          url: `${SITE_ORIGIN}/`,
          name: 'Ботаника, орнамент и тихая графика',
          headline: 'Ботаника, орнамент и тихая графика',
          description:
            'Тату-мастер Маша в СПб (м. Достоевская): ботаника, цветы, шипастый орнамент, готика и гравюра от 4 000 ₽. Приватная работа один на один, запись в Telegram.',
          inLanguage: 'ru-RU',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': STUDIO_ID },
        },
      ],
    }),
  },
  {
    id: 'works',
    path: '/works/',
    h1: 'Работы',
    title: 'Портфолио тату в СПб — Машкет | Все работы',
    description:
      'Портфолио тату-мастера Маши в СПб: ботаника, цветы, шипастый орнамент, готика, тонкая графика и гравюра. Фильтры и запись.',
    canonical: `${SITE_ORIGIN}/works/`,
    ogTitle: 'Портфолио тату в СПб — Машкет',
    ogDescription:
      'Архив татуировок Маши в Санкт-Петербурге у м. Достоевская: ботаника, цветы, органичный орнамент, тонкая графика, готика и гравюра.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbName: 'Работы',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/works/',
        h1: 'Работы',
        description:
          'Портфолио тату-мастера Маши в Санкт-Петербурге (м. Достоевская): ботанический блэкворк, цветы, шипастый орнамент, тонкая графика, готика и гравюра.',
        pageType: 'CollectionPage',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
        ],
      }),
  },
  {
    id: 'style-botanika',
    path: '/styles/botanika/',
    h1: 'Тату ботаника в СПб',
    title: 'Тату ботаника — фото, особенности стиля и цены в СПб | Маша',
    description:
      'Ботанические тату в СПб у м. Достоевская от мастера Маши: тёмные лилии, ветви, шипы и травы от 4 000 ₽. Запись в Telegram.',
    canonical: `${SITE_ORIGIN}/styles/botanika/`,
    ogTitle: 'Тату ботаника — фото, особенности стиля и цены в СПб | Маша',
    ogDescription:
      'Ботанический блэкворк и тёмная флора по анатомии тела в Санкт-Петербурге у м. Достоевская. Примеры работ, цены от 4 000 ₽ и запись.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Ботаника',
    parentPath: '/works/',
    styleSlug: 'botanika',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/botanika/',
        h1: 'Тату ботаника в СПб',
        description:
          'Ботанические тату в Санкт-Петербурге у м. Достоевская от мастера Маши: тёмные лилии, ветви, шипы и травы по линиям тела.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Ботаника', url: `${SITE_ORIGIN}/styles/botanika/` },
        ],
        faqItems: STYLES_DATA.botanika.faq,
      }),
  },
  {
    id: 'style-cvety',
    path: '/styles/cvety/',
    h1: 'Тату цветы',
    title: 'Тату цветы — фото, эскизы, значения и цены в СПб | Маша',
    description:
      'Цветочные тату в СПб: тёмные лилии, розы, шипы и полевые травы в тонкой графике и блэкворке. Фото, значения и запись к Маше.',
    canonical: `${SITE_ORIGIN}/styles/cvety/`,
    ogTitle: 'Тату цветы — фото, эскизы, значения и цены в СПб | Маша',
    ogDescription:
      'Цветочные тату в чёрной графике и тёмном блэкворке: лилии, розы, папоротник, шипы и полевые травы. Фото, значения и цены от 4 000 ₽.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Цветы',
    parentPath: '/works/',
    styleSlug: 'cvety',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/cvety/',
        h1: 'Тату цветы',
        description:
          'Цветочные татуировки в Санкт-Петербурге: тёмные лилии, розы, шипы и полевые травы в тонкой графике и блэкворке.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Цветы', url: `${SITE_ORIGIN}/styles/cvety/` },
        ],
        faqItems: STYLES_DATA.cvety.faq,
      }),
  },
  {
    id: 'style-ornament',
    path: '/styles/ornament/',
    h1: 'Тату орнамент в СПб',
    title: 'Тату орнамент — органичный блэкворк, шипы и цены в СПб | Маша',
    description:
      'Органичный шипастый орнамент и блэкворк в СПб у м. Достоевская от Маши: композиции по анатомии плеча, шеи, рук от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/ornament/`,
    ogTitle: 'Тату орнамент — органичный блэкворк, шипы и цены в СПб | Маша',
    ogDescription:
      'Органичный шипастый орнамент и контрастный блэкворк по линиям тела в Санкт-Петербурге у м. Достоевская.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Орнамент',
    parentPath: '/works/',
    styleSlug: 'ornament',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/ornament/',
        h1: 'Тату орнамент в СПб',
        description:
          'Органичный шипастый орнамент и блэкворк в Санкт-Петербурге у м. Достоевская от мастера Маши.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Орнамент', url: `${SITE_ORIGIN}/styles/ornament/` },
        ],
        faqItems: STYLES_DATA.ornament.faq,
      }),
  },
  {
    id: 'style-grafika',
    path: '/styles/grafika/',
    h1: 'Тату графика в СПб',
    title: 'Тату графика — тонкие линии, випшейдинг и цены в СПб | Маша',
    description:
      'Тату в стиле тонкая графика в СПб у м. Достоевская от мастера Маши: випшейдинг, тёмная иллюстрация и эскизы от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/grafika/`,
    ogTitle: 'Тату графика — тонкие линии, випшейдинг и цены в СПб | Маша',
    ogDescription:
      'Тонкая графика, точечное затенение и плотный чёрный контраст в Санкт-Петербурге у м. Достоевская.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Графика',
    parentPath: '/works/',
    styleSlug: 'grafika',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/grafika/',
        h1: 'Тату графика в СПб',
        description:
          'Тату в стиле тонкая графика и чёрный контраст в Санкт-Петербурге у м. Достоевская от мастера Маши.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Графика', url: `${SITE_ORIGIN}/styles/grafika/` },
        ],
        faqItems: STYLES_DATA.grafika.faq,
      }),
  },
  {
    id: 'style-gravyura',
    path: '/styles/gravyura/',
    h1: 'Тату гравюра в СПб',
    title: 'Тату гравюра — фото, штриховка и цены в СПб | Маша',
    description:
      'Гравюрные тату в СПб у м. Достоевская от мастера Маши: винтажная штриховка, книжная иллюстрация и леттеринг от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/gravyura/`,
    ogTitle: 'Тату гравюра — фото, штриховка и цены в СПб | Маша',
    ogDescription:
      'Гравюрная штриховка, винтажная иллюстрация и авторский леттеринг в Санкт-Петербурге у м. Достоевская.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Гравюра',
    parentPath: '/works/',
    styleSlug: 'gravyura',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/gravyura/',
        h1: 'Тату гравюра в СПб',
        description:
          'Гравюрные тату в Санкт-Петербурге у м. Достоевская от мастера Маши: винтажная штриховка и орнаментальный леттеринг.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Гравюра', url: `${SITE_ORIGIN}/styles/gravyura/` },
        ],
        faqItems: STYLES_DATA.gravyura.faq,
      }),
  },
  {
    id: 'style-gotika',
    path: '/styles/gotika/',
    h1: 'Тату готика в СПб',
    title: 'Тату готика — готическая графика, шипы и цены в СПб | Маша',
    description:
      'Готические тату в СПб у м. Достоевская от Маши: тёмная графика, шипастый орнамент, силуэты соборов и гравюра от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/gotika/`,
    ogTitle: 'Тату готика — готическая графика, шипы и цены в СПб | Маша',
    ogDescription:
      'Тату в стиле готика и тёмная графика в Санкт-Петербурге у м. Достоевская: шипы, готический леттеринг, гравюра и ботаника от 4 000 ₽.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Готика',
    parentPath: '/works/',
    styleSlug: 'gotika',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/styles/gotika/',
        h1: 'Тату готика в СПб',
        description:
          'Готические тату в Санкт-Петербурге у м. Достоевская от мастера Маши: тёмная графика, органичные шипы, готический леттеринг и винтажная гравюра.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'Готика', url: `${SITE_ORIGIN}/styles/gotika/` },
        ],
        faqItems: STYLES_DATA.gotika.faq,
      }),
  },

  /* Body-Placement Landing Pages (/mesta/*) */
  {
    id: 'mesta-na-bedre',
    path: '/mesta/na-bedre/',
    h1: 'Тату на бедре',
    title: 'Тату на бедре — фото, идеи, боль и цены в СПб | Маша',
    description:
      'Тату на бедре в СПб: фото работ, ботанические ветви, лилии и орнамент, уровень боли, уход и цены. Запись у м. Достоевская.',
    canonical: `${SITE_ORIGIN}/mesta/na-bedre/`,
    ogTitle: 'Тату на бедре — фото, идеи, боль и цены в СПб | Маша',
    ogDescription:
      'Ботанические композиции, цветы и графика на бедре в Санкт-Петербурге: реальные фото, анатомическая посадка и ориентир по стоимости.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'На бедре',
    parentPath: '/works/',
    placementSlug: 'na-bedre',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/mesta/na-bedre/',
        h1: 'Тату на бедре',
        description:
          'Татуировки на бедре в Санкт-Петербурге от мастера Маши: ботаника, цветы, орнамент, ощущения, уход и стоимость.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'На бедре', url: `${SITE_ORIGIN}/mesta/na-bedre/` },
        ],
        faqItems: PLACEMENTS_DATA['na-bedre'].faq,
      }),
  },
  {
    id: 'mesta-na-pleche',
    path: '/mesta/na-pleche/',
    h1: 'Тату на плече',
    title: 'Тату на плече — фото, эскизы, анатомия и цены в СПб | Маша',
    description:
      'Тату на плече в СПб от Маши: шипастый орнамент, готические браслеты, гравюра и ботаника. Фото, уровень боли и цены от 6 000 ₽.',
    canonical: `${SITE_ORIGIN}/mesta/na-pleche/`,
    ogTitle: 'Тату на плече — фото, эскизы, анатомия и цены в СПб | Маша',
    ogDescription:
      'Органичный блэкворк, гравюра и графика на плече в Санкт-Петербурге: анатомическая посадка, комфорт на сеансе и примеры работ.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'На плече',
    parentPath: '/works/',
    placementSlug: 'na-pleche',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/mesta/na-pleche/',
        h1: 'Тату на плече',
        description:
          'Татуировки на плече в Санкт-Петербурге от мастера Маши: органичный орнамент, гравюрная штриховка, тонкая графика и тёмная ботаника.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'На плече', url: `${SITE_ORIGIN}/mesta/na-pleche/` },
        ],
        faqItems: PLACEMENTS_DATA['na-pleche'].faq,
      }),
  },
  {
    id: 'mesta-na-ruke',
    path: '/mesta/na-ruke/',
    h1: 'Тату на руке и предплечье',
    title: 'Тату на руке и предплечье — фото, стили и цены в СПб | Маша',
    description:
      'Тату на руке и предплечье в СПб: тонкая графика, гравюрные миниатюры, цветы и браслеты. Реальные фото, уход и цены от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/mesta/na-ruke/`,
    ogTitle: 'Тату на руке и предплечье — фото, стили и цены в СПб | Маша',
    ogDescription:
      'Тонкая графика, гравюра, цветы и браслеты на предплечье и руке в Санкт-Петербурге: фото работ, заживление и запись.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'На руке',
    parentPath: '/works/',
    placementSlug: 'na-ruke',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/mesta/na-ruke/',
        h1: 'Тату на руке и предплечье',
        description:
          'Татуировки на руке и предплечье в Санкт-Петербурге от мастера Маши: тонкая линия, дотворк, гравюра, цветы и браслеты.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'На руке', url: `${SITE_ORIGIN}/mesta/na-ruke/` },
        ],
        faqItems: PLACEMENTS_DATA['na-ruke'].faq,
      }),
  },
  {
    id: 'mesta-na-shee',
    path: '/mesta/na-shee/',
    h1: 'Тату на шее',
    title: 'Тату на шее — фото, особенности заживления и цены в СПб | Маша',
    description:
      'Тату на шее и ключицах в СПб: готика, симметричный шипастый блэкворк, леттеринг и графика. Фото работ, боль, уход и цены.',
    canonical: `${SITE_ORIGIN}/mesta/na-shee/`,
    ogTitle: 'Тату на шее — фото, особенности заживления и цены в СПб | Маша',
    ogDescription:
      'Готический блэкворк, симметричный орнамент и леттеринг на шее и ключицах в Санкт-Петербурге: фото работ, боль и особенности ухода.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'На шее',
    parentPath: '/works/',
    placementSlug: 'na-shee',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/mesta/na-shee/',
        h1: 'Тату на шее',
        description:
          'Татуировки на шее и ключицах в Санкт-Петербурге от мастера Маши: симметричный шипастый орнамент, готика, леттеринг и уход.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Работы', url: `${SITE_ORIGIN}/works/` },
          { name: 'На шее', url: `${SITE_ORIGIN}/mesta/na-shee/` },
        ],
        faqItems: PLACEMENTS_DATA['na-shee'].faq,
      }),
  },

  /* Evergreen Guides / Knowledge Hub (/guides/*) */
  {
    id: 'guides',
    path: '/guides/',
    h1: 'Гид по татуировкам',
    title: 'Гид по татуировкам — подготовка, боль, уход и цены | Маша СПб',
    description:
      'Гид по татуировкам от мастера Маши: первый сеанс, карта боли, заживление по дням, значение цветов и расчёт стоимости в СПб.',
    canonical: `${SITE_ORIGIN}/guides/`,
    ogTitle: 'Гид по татуировкам — подготовка, боль, уход и цены | Маша СПб',
    ogDescription:
      'Пять подробных статей без мифов: как сделать первую тату, где больнее, календарь заживления по дням, значения цветов и ценообразование.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Гид',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/guides/',
        h1: 'Гид по татуировкам',
        description:
          'Статьи и памятки тату-мастера Маши о подготовке к первой татуировке, карте боли, уходе по дням, символике цветов и стоимости.',
        pageType: 'CollectionPage',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
        ],
        extraNodes: [artistEntity()],
      }),
  },
  {
    id: 'guide-kak-sdelat-tatu',
    path: '/guides/kak-sdelat-tatu/',
    h1: 'Как сделать тату: пошаговый гид',
    title: 'Как сделать тату: пошаговый гид для первого раза | Маша СПб',
    description:
      'Как сделать первую татуировку без ошибок: выбор стиля и мастера, зона, размер, подготовка за 48 часов, трансфер и уход.',
    canonical: `${SITE_ORIGIN}/guides/kak-sdelat-tatu/`,
    ogTitle: 'Как сделать тату: пошаговый гид для первого раза | Маша СПб',
    ogDescription:
      'Понятный маршрут от идеи до зажившей татуировки: выбор мастера, комфортной зоны, масштаба и спокойная подготовка к первому сеансу.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Как сделать тату',
    parentPath: '/guides/',
    guideSlug: 'kak-sdelat-tatu',
    buildJsonLd: () => {
      const guide = GUIDES_DATA['kak-sdelat-tatu'];
      const url = `${SITE_ORIGIN}${guide.path}`;
      return buildSubpageGraph({
        path: guide.path,
        h1: guide.h1,
        description: guide.subtitle,
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
          { name: 'Как сделать тату', url },
        ],
        faqItems: guide.faq,
        extraNodes: [
          artistEntity(),
          buildArticleNode({
            url,
            headline: guide.h1,
            description: guide.subtitle,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        ],
      });
    },
  },
  {
    id: 'guide-bolno-li-delat-tatu',
    path: '/guides/bolno-li-delat-tatu/',
    h1: 'Больно ли делать тату: карта боли',
    title: 'Больно ли делать тату: карта боли по частям тела | Маша СПб',
    description:
      'Больно ли делать тату на плече, руке, бедре, шее и рёбрах: честная карта боли 1–10, влияние стиля и советы перед сеансом.',
    canonical: `${SITE_ORIGIN}/guides/bolno-li-delat-tatu/`,
    ogTitle: 'Больно ли делать тату: карта боли по частям тела | Маша СПб',
    ogDescription:
      'Таблица чувствительности по зонам тела, на что похожи ощущения от тонкой графики и блэкворка и как комфортно пройти сеанс.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Карта боли',
    parentPath: '/guides/',
    guideSlug: 'bolno-li-delat-tatu',
    buildJsonLd: () => {
      const guide = GUIDES_DATA['bolno-li-delat-tatu'];
      const url = `${SITE_ORIGIN}${guide.path}`;
      return buildSubpageGraph({
        path: guide.path,
        h1: guide.h1,
        description: guide.subtitle,
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
          { name: 'Карта боли', url },
        ],
        faqItems: guide.faq,
        extraNodes: [
          artistEntity(),
          buildArticleNode({
            url,
            headline: guide.h1,
            description: guide.subtitle,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        ],
      });
    },
  },
  {
    id: 'guide-zazhivlenie-tatu-po-dnyam',
    path: '/guides/zazhivlenie-tatu-po-dnyam/',
    h1: 'Заживление тату по дням',
    title: 'Заживление тату по дням: уход, плёнка и частые ошибки | Маша СПб',
    description:
      'Как заживает татуировка с 1 по 30 день: календарь по дням, снятие плёнки, уход с пелёнками и частые ошибки в первые недели.',
    canonical: `${SITE_ORIGIN}/guides/zazhivlenie-tatu-po-dnyam/`,
    ogTitle: 'Заживление тату по дням: уход, плёнка и частые ошибки | Маша СПб',
    ogDescription:
      'Пошаговый календарь восстановления кожи после тату, правила снятия мембранной плёнки и защита чёткости линий на годы.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Заживление по дням',
    parentPath: '/guides/',
    guideSlug: 'zazhivlenie-tatu-po-dnyam',
    buildJsonLd: () => {
      const guide = GUIDES_DATA['zazhivlenie-tatu-po-dnyam'];
      const url = `${SITE_ORIGIN}${guide.path}`;
      return buildSubpageGraph({
        path: guide.path,
        h1: guide.h1,
        description: guide.subtitle,
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
          { name: 'Заживление по дням', url },
        ],
        faqItems: guide.faq,
        extraNodes: [
          artistEntity(),
          buildArticleNode({
            url,
            headline: guide.h1,
            description: guide.subtitle,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        ],
      });
    },
  },
  {
    id: 'guide-znachenie-tatu-cvetov',
    path: '/guides/znachenie-tatu-cvetov/',
    h1: 'Значение тату цветов и растений',
    title: 'Значение тату цветов и ботаники: лилии, розы, шипы, папоротник | Маша',
    description:
      'Значение тату цветов и растений: лилии, розы, шипы, папоротник, плющ, ирисы и полевые травы в тёмной графике и блэкворке.',
    canonical: `${SITE_ORIGIN}/guides/znachenie-tatu-cvetov/`,
    ogTitle: 'Значение тату цветов и ботаники: лилии, розы, шипы, папоротник | Маша',
    ogDescription:
      'Символика цветов и северных растений в эстетике тёмного гербария и советы по сборке гармоничного эскиза.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Значение цветов',
    parentPath: '/guides/',
    guideSlug: 'znachenie-tatu-cvetov',
    buildJsonLd: () => {
      const guide = GUIDES_DATA['znachenie-tatu-cvetov'];
      const url = `${SITE_ORIGIN}${guide.path}`;
      return buildSubpageGraph({
        path: guide.path,
        h1: guide.h1,
        description: guide.subtitle,
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
          { name: 'Значение цветов', url },
        ],
        faqItems: guide.faq,
        extraNodes: [
          artistEntity(),
          buildArticleNode({
            url,
            headline: guide.h1,
            description: guide.subtitle,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        ],
      });
    },
  },
  {
    id: 'guide-skolko-stoit-tatu',
    path: '/guides/skolko-stoit-tatu/',
    h1: 'Сколько стоит сделать татуировку',
    title: 'Сколько стоит тату: от чего зависит цена татуировки | Маша СПб',
    description:
      'Сколько стоит тату в СПб и от чего зависит цена: размер, детализация, зона тела, стерильные расходники, эскиз и предоплата.',
    canonical: `${SITE_ORIGIN}/guides/skolko-stoit-tatu/`,
    ogTitle: 'Сколько стоит тату: от чего зависит цена татуировки | Маша СПб',
    ogDescription:
      'Прозрачный разбор цен на татуировки: ориентиры по размерам от 4 000 ₽, пять факторов стоимости и что входит в сеанс.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Сколько стоит тату',
    parentPath: '/guides/',
    guideSlug: 'skolko-stoit-tatu',
    buildJsonLd: () => {
      const guide = GUIDES_DATA['skolko-stoit-tatu'];
      const url = `${SITE_ORIGIN}${guide.path}`;
      return buildSubpageGraph({
        path: guide.path,
        h1: guide.h1,
        description: guide.subtitle,
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Гид', url: `${SITE_ORIGIN}/guides/` },
          { name: 'Сколько стоит тату', url },
        ],
        faqItems: guide.faq,
        extraNodes: [
          artistEntity(),
          buildArticleNode({
            url,
            headline: guide.h1,
            description: guide.subtitle,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        ],
      });
    },
  },

  /* Core Utility, Legal & Studio Pages */
  {
    id: 'prices',
    path: '/prices/',
    h1: 'Цены на тату в СПб',
    title: 'Тату цены — сколько стоит сделать татуировку в СПб | Маша',
    description:
      'Тату цены в СПб у Маши: до 5 см 4–5 тыс. ₽, 5–10 см 6–8 тыс. ₽, 10–15 см 9–11 тыс. ₽, 15+ см по эскизу. Расчёт за 5 минут.',
    canonical: `${SITE_ORIGIN}/prices/`,
    ogTitle: 'Тату цены — сколько стоит сделать татуировку в СПб | Маша',
    ogDescription:
      'Прозрачный прайс по размерам от 4 000 ₽: до 5 см, 5–10 см, 10–15 см и крупные проекты 15+ см. Условия и быстрый расчёт в СПб.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbName: 'Цены',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/prices/',
        h1: 'Цены на тату в СПб',
        description:
          'Примерная стоимость татуировки в Санкт-Петербурге у мастера Маши (м. Достоевская): до 5 см 4–5 тыс. ₽, 5–10 см 6–8 тыс. ₽, 10–15 см 9–11 тыс. ₽, 15+ см индивидуально.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Цены', url: `${SITE_ORIGIN}/prices/` },
        ],
        faqItems: PRICES_FAQ,
      }),
  },
  {
    id: 'care',
    path: '/care/',
    h1: 'Подготовка и уход за тату',
    title: 'Подготовка к сеансу и уход за тату — Машкет | СПб',
    description:
      'Подготовка к сеансу тату и правильный уход во время заживления: мембранная плёнка, пелёнки, этапы и ответы на частые вопросы.',
    canonical: `${SITE_ORIGIN}/care/`,
    ogTitle: 'Подготовка и уход за тату — Машкет',
    ogDescription:
      'Понятная памятка по подготовке к сеансу и заживлению татуировки без лишней суеты.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbName: 'Уход',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/care/',
        h1: 'Подготовка и уход за тату',
        description:
          'Как подготовиться к сеансу татуировки и правильно ухаживать за тату во время заживления.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Уход', url: `${SITE_ORIGIN}/care/` },
        ],
        faqItems: CARE_FAQ,
      }),
  },
  {
    id: 'about',
    path: '/about/',
    h1: 'О мастере',
    title: 'О мастере и пространстве в СПб — Машкет | Тату у м. Достоевская',
    description:
      'Тату-мастер Маша в СПб у м. Достоевская: подход к эскизам и анатомии, стерильность, одноразовые расходники, работа 1 на 1.',
    canonical: `${SITE_ORIGIN}/about/`,
    ogTitle: 'О мастере — Машкет (тату-мастер Маша, СПб)',
    ogDescription:
      'Подход к работе, стерильность и приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот» у м. Достоевская.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbName: 'О мастере',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/about/',
        h1: 'О мастере',
        description:
          'Тату-мастер Маша в Санкт-Петербурге (м. Достоевская): подход к эскизам, стерильность и приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот».',
        pageType: 'AboutPage',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'О мастере', url: `${SITE_ORIGIN}/about/` },
        ],
        extraNodes: [artistEntity()],
      }),
  },
  {
    id: 'contacts',
    path: '/contacts/',
    h1: 'Контакты',
    title: 'Тату у м. Достоевская, Владимирская и Лиговский проспект — Контакты | Маша СПб',
    description:
      'Тату в центре СПб: ул. Достоевского, 40-44Б (м. Достоевская, Владимирская, Лиговский проспект). Карта, маршруты и запись.',
    canonical: `${SITE_ORIGIN}/contacts/`,
    ogTitle: 'Тату у м. Достоевская, Владимирская и Лиговский проспект — Контакты',
    ogDescription:
      'Санкт-Петербург, ул. Достоевского, 40-44Б: 3–4 мин от м. Достоевская, 5 мин от м. Владимирская, 7–8 мин от м. Лиговский проспект. Карта проезда и связь в Telegram.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Контакты',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/contacts/',
        h1: 'Контакты',
        description:
          'Контакты и адрес тату-мастера Маши в Санкт-Петербурге: 191119, ул. Достоевского, 40-44Б (м. Достоевская, Владимирская, Лиговский проспект), тату-коворкинг «Гуд Плейс Тату Спот».',
        pageType: 'ContactPage',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Контакты', url: `${SITE_ORIGIN}/contacts/` },
        ],
        faqItems: CONTACTS_FAQ,
        extraNodes: [artistEntity()],
      }),
  },
  {
    id: 'privacy',
    path: '/privacy/',
    h1: 'Политика конфиденциальности',
    title: 'Политика конфиденциальности — Машкет | mashkettattoo.ru',
    description:
      'Политика обработки персональных данных и использования файлов cookie на сайте mashkettattoo.ru в соответствии с 152-ФЗ.',
    canonical: `${SITE_ORIGIN}/privacy/`,
    ogTitle: 'Политика конфиденциальности — mashkettattoo.ru',
    ogDescription:
      'Сведения об использовании файлов cookie, веб-аналитики и обращений через мессенджеры.',
    changefreq: 'yearly',
    priority: '0.3',
    breadcrumbName: 'Конфиденциальность',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/privacy/',
        h1: 'Политика конфиденциальности',
        description:
          'Политика обработки персональных данных и использования файлов cookie на сайте mashkettattoo.ru.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Конфиденциальность', url: `${SITE_ORIGIN}/privacy/` },
        ],
      }),
  },
  {
    id: 'terms',
    path: '/terms/',
    h1: 'Правила записи и сеанса',
    title: 'Правила записи и сеанса тату — Машкет | СПб',
    description:
      'Правила записи на тату в СПб у м. Достоевская: возраст 18+, предоплата и перенос сеанса, противопоказания и авторские права.',
    canonical: `${SITE_ORIGIN}/terms/`,
    ogTitle: 'Правила записи и сеанса — Машкет',
    ogDescription:
      'Возраст 18+, перенос записи, противопоказания и работа с индивидуальными эскизами.',
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbName: 'Правила записи',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/terms/',
        h1: 'Правила записи и сеанса',
        description:
          'Условия записи на татуировку в Санкт-Петербурге (м. Достоевская): возраст 18+, предоплата, перенос и противопоказания.',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Правила записи', url: `${SITE_ORIGIN}/terms/` },
        ],
      }),
  },
];

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0]?.split('#')[0] ?? '/';
  if (!withoutQuery || withoutQuery === '/') return '/';
  const withLeading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getRouteByPath(rawPath: string): RouteMeta | undefined {
  const normalized = normalizePathname(rawPath);
  return ROUTES.find((r) => r.path === normalized);
}

export const STYLE_LINKS: Array<{ slug: StyleSlug; path: string; label: string }> = [
  { slug: 'botanika', path: '/styles/botanika/', label: 'Ботаника' },
  { slug: 'cvety', path: '/styles/cvety/', label: 'Цветы' },
  { slug: 'ornament', path: '/styles/ornament/', label: 'Орнамент' },
  { slug: 'grafika', path: '/styles/grafika/', label: 'Графика' },
  { slug: 'gravyura', path: '/styles/gravyura/', label: 'Гравюра' },
  { slug: 'gotika', path: '/styles/gotika/', label: 'Готика' },
];

export const PLACEMENT_LINKS: Array<{ slug: PlacementSlug; path: string; label: string }> = [
  { slug: 'na-bedre', path: '/mesta/na-bedre/', label: 'На бедре' },
  { slug: 'na-pleche', path: '/mesta/na-pleche/', label: 'На плече' },
  { slug: 'na-ruke', path: '/mesta/na-ruke/', label: 'На руке' },
  { slug: 'na-shee', path: '/mesta/na-shee/', label: 'На шее' },
];

export const GUIDE_LINKS: Array<{ slug: GuideSlug; path: string; label: string }> = [
  { slug: 'kak-sdelat-tatu', path: '/guides/kak-sdelat-tatu/', label: 'Как сделать тату' },
  { slug: 'bolno-li-delat-tatu', path: '/guides/bolno-li-delat-tatu/', label: 'Карта боли' },
  {
    slug: 'zazhivlenie-tatu-po-dnyam',
    path: '/guides/zazhivlenie-tatu-po-dnyam/',
    label: 'Заживление по дням',
  },
  {
    slug: 'znachenie-tatu-cvetov',
    path: '/guides/znachenie-tatu-cvetov/',
    label: 'Значение цветов',
  },
  { slug: 'skolko-stoit-tatu', path: '/guides/skolko-stoit-tatu/', label: 'Сколько стоит тату' },
];

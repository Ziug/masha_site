import { SITE_CONFIG } from './config/siteConfig';
import { CARE_FAQ, PRICES_FAQ, type FaqItem } from './data/faqs';
import { STYLES_DATA } from './data/styles';

export type StyleSlug = 'botanika' | 'ornament' | 'grafika' | 'gravyura';

export type RouteId =
  | 'home'
  | 'works'
  | 'style-botanika'
  | 'style-ornament'
  | 'style-grafika'
  | 'style-gravyura'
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
    name: SITE_CONFIG.artistName,
    url: `${SITE_ORIGIN}/`,
    image: OG_IMAGE_URL,
    ...(includeDescription
      ? {
          description:
            'Тату-мастер Маша в Санкт-Петербурге (м. Достоевская): ботанический блэкворк, органичный орнамент, тонкая графика и гравюра. Приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот».',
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
    name: SITE_CONFIG.artistName,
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
    title: 'Тату в СПб — Маша | Ботаника, орнамент и графика',
    description:
      'Тату-мастер Маша в СПб (м. Достоевская): ботаника, шипастый орнамент, тонкая графика и гравюра от 4 000 ₽. Приватная работа один на один, запись в Telegram.',
    canonical: `${SITE_ORIGIN}/`,
    ogTitle: 'Тату в СПб — Маша | Ботаника, орнамент и графика',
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
            'Тату-мастер Маша в СПб (м. Достоевская): ботаника, шипастый орнамент, тонкая графика и гравюра от 4 000 ₽. Приватная работа один на один, запись в Telegram.',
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
    title: 'Портфолио тату в СПб — Маша | Все работы',
    description:
      'Портфолио тату-мастера Маши в СПб (м. Достоевская): ботанический блэкворк, шипастый орнамент, тонкая графика и гравюра. Фильтры и запись.',
    canonical: `${SITE_ORIGIN}/works/`,
    ogTitle: 'Портфолио тату в СПб — Маша',
    ogDescription:
      'Архив татуировок Маши в Санкт-Петербурге у м. Достоевская: ботаника, органичный орнамент, тонкая графика и гравюрные работы.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbName: 'Работы',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/works/',
        h1: 'Работы',
        description:
          'Портфолио тату-мастера Маши в Санкт-Петербурге (м. Достоевская): ботанический блэкворк, шипастый орнамент, тонкая графика и гравюра.',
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
    title: 'Тату ботаника в СПб — Маша | Ботанический блэкворк и цветы',
    description:
      'Ботанические тату в СПб у м. Достоевская от мастера Маши: тёмные лилии, ветви, шипы и травы от 4 000 ₽. Индивидуальные эскизы, запись в Telegram.',
    canonical: `${SITE_ORIGIN}/styles/botanika/`,
    ogTitle: 'Тату ботаника в СПб — Маша',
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
    id: 'style-ornament',
    path: '/styles/ornament/',
    h1: 'Тату орнамент в СПб',
    title: 'Тату орнамент в СПб — Маша | Шипастый орнамент и блэкворк',
    description:
      'Органичный шипастый орнамент и блэкворк в СПб у м. Достоевская от мастера Маши. Композиции по анатомии плеча, шеи, талии и рук от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/ornament/`,
    ogTitle: 'Тату орнамент в СПб — Маша',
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
    title: 'Тату графика в СПб — Маша | Тонкая графика и чёрные линии',
    description:
      'Тату в стиле тонкая графика и чёрный контраст в СПб у м. Достоевская от мастера Маши. Точечная штриховка, тёмная иллюстрация и эскизы от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/grafika/`,
    ogTitle: 'Тату графика в СПб — Маша',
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
    title: 'Тату гравюра в СПб — Маша | Гравюрная штриховка и леттеринг',
    description:
      'Гравюрные тату в СПб у м. Достоевская от мастера Маши: винтажная штриховка, книжная иллюстрация и орнаментальный леттеринг от 4 000 ₽.',
    canonical: `${SITE_ORIGIN}/styles/gravyura/`,
    ogTitle: 'Тату гравюра в СПб — Маша',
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
    id: 'prices',
    path: '/prices/',
    h1: 'Цены на тату в СПб',
    title: 'Цены на тату в СПб — Маша | Прайс по размерам и условия',
    description:
      'Цены на тату в СПб у мастера Маши: до 5 см 4–5 тыс. ₽, 5–10 см 6–8 тыс. ₽, 10–15 см 9–11 тыс. ₽, 15+ см индивидуально. Запись у м. Достоевская.',
    canonical: `${SITE_ORIGIN}/prices/`,
    ogTitle: 'Цены на тату в СПб — Маша',
    ogDescription:
      'Прозрачный прайс по размерам от 4 000 ₽: до 5 см, 5–10 см, 10–15 см и крупные проекты 15+ см. Условия и запись в СПб.',
    changefreq: 'monthly',
    priority: '0.8',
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
    title: 'Подготовка к сеансу и уход за тату — Маша | СПб',
    description:
      'Как подготовиться к сеансу татуировки и правильно ухаживать за тату во время заживления: заживляющая плёнка, пелёнки, этапы и частые вопросы.',
    canonical: `${SITE_ORIGIN}/care/`,
    ogTitle: 'Подготовка и уход за тату — Маша',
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
    title: 'О мастере и пространстве в СПб — Маша | Тату у м. Достоевская',
    description:
      'Тату-мастер Маша в СПб у м. Достоевская: подход к эскизам и анатомии, стерильность, одноразовые расходники и приватная работа один на один.',
    canonical: `${SITE_ORIGIN}/about/`,
    ogTitle: 'О мастере — Маша, тату в СПб',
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
    title: 'Контакты и адрес тату-студии в СПб — Маша | м. Достоевская',
    description:
      'Контакты тату-мастера Маши в Санкт-Петербурге: адрес ул. Достоевского, 40-44Б (м. Достоевская, Гуд Плейс Тату Спот), карта проезда и запись в Telegram.',
    canonical: `${SITE_ORIGIN}/contacts/`,
    ogTitle: 'Контакты и адрес в СПб — Маша',
    ogDescription:
      'Санкт-Петербург, ул. Достоевского, 40-44Б (м. Достоевская, тату-коворкинг «Гуд Плейс Тату Спот»). Карта проезда и связь в Telegram и Instagram.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbName: 'Контакты',
    buildJsonLd: () =>
      buildSubpageGraph({
        path: '/contacts/',
        h1: 'Контакты',
        description:
          'Контакты и адрес тату-мастера Маши в Санкт-Петербурге: 191119, ул. Достоевского, 40-44Б, м. Достоевская, тату-коворкинг «Гуд Плейс Тату Спот».',
        pageType: 'ContactPage',
        breadcrumbItems: [
          { name: 'Главная', url: `${SITE_ORIGIN}/` },
          { name: 'Контакты', url: `${SITE_ORIGIN}/contacts/` },
        ],
        extraNodes: [artistEntity()],
      }),
  },
  {
    id: 'privacy',
    path: '/privacy/',
    h1: 'Политика конфиденциальности',
    title: 'Политика конфиденциальности — Маша | mashkettattoo.ru',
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
    title: 'Правила записи и сеанса тату — Маша | СПб',
    description:
      'Правила записи на тату в СПб у м. Достоевская: возраст 18+, предоплата и перенос сеанса, медицинские противопоказания и авторские права.',
    canonical: `${SITE_ORIGIN}/terms/`,
    ogTitle: 'Правила записи и сеанса — Маша',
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
  { slug: 'ornament', path: '/styles/ornament/', label: 'Орнамент' },
  { slug: 'grafika', path: '/styles/grafika/', label: 'Графика' },
  { slug: 'gravyura', path: '/styles/gravyura/', label: 'Гравюра' },
];

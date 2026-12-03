export interface SizeOption {
  id: 'xs' | 'sm' | 'md' | 'lg';
  label: string;
  range: string;
  price: string;
  priceRangeFull: string;
  value: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'Машкет',
  artistName: 'Маша',
  brandMarkText: 'Машкет',
  city: 'Санкт-Петербург',
  metro: 'м. Достоевская',
  studioNote: 'приватная работа один на один в тату-коворкинге, м. Достоевская',
  studioFullNote:
    'приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот», м. Достоевская',
  studio: {
    spaceName: 'Гуд Плейс Тату Спот',
    streetAddress: 'ул. Достоевского, 40-44Б',
    postalCode: '191119',
    district: 'Центральный район',
    metro: 'м. Достоевская',
    nearbyMetro: ['Достоевская', 'Владимирская', 'Лиговский проспект', 'Звенигородская'],
    metroWalkingTimes: [
      { station: 'м. Достоевская', walk: '3–4 мин пешком' },
      { station: 'м. Владимирская', walk: '5 мин пешком' },
      { station: 'м. Лиговский проспект', walk: '7–8 мин пешком' },
    ],
    geo: {
      latitude: 59.9239,
      longitude: 30.3514,
    },
    formatNote:
      'приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот», м. Достоевская',
    yandexMapsOrgId: '175728010810',
    yandexMapsUrl: 'https://yandex.ru/maps/org/gud_pleys_tatu_spot/175728010810',
    yandexMapsWidgetUrl:
      'https://yandex.ru/map-widget/v1/?z=16&ol=biz&oid=175728010810&lang=ru_RU',
    yandexReviewsLabel: 'Отзывы на Яндекс Картах',
  },
  pricing: {
    startingPrice: 'от 4 000 ₽',
    prepaymentNote: 'Запись подтверждается предоплатой',
    disclaimer:
      'Важно помнить, что итоговая цена может меняться в зависимости от сложности, детализации и размера работы. Ниже представлена примерная стоимость, на которую можно ориентироваться при планировании сеанса.',
  },
  bookingWindow: {
    isOpen: true,
    statusLabel: 'Открыта запись',
    responseTime: 'Отвечаю в течение дня',
    ageRequirement: 'Строго 18+',
  },
  socials: {
    telegramHandle: '@mashhket',
    telegramUrl: 'https://t.me/mashhket',
    /** Укажите ссылку на Telegram-канал со свободными флешами и окнами, когда он будет открыт */
    telegramChannelUrl: '' as string,
    telegramChannelHandle: '' as string,
    instagramHandle: '@mashhket',
    instagramUrl: 'https://instagram.com/mashhket',
  },
} as const;

export const PRICE_TIERS: SizeOption[] = [
  {
    id: 'xs',
    label: 'Миниатюра',
    range: 'до 5 см',
    price: '4–5 тыс. ₽',
    priceRangeFull: '4 000 – 5 000 ₽',
    value: 'Миниатюра (до 5 см, 4 000 – 5 000 ₽)',
    description:
      'Небольшие ботанические ветви, мини-графика, символы и аккуратные акценты для запястья, ключицы, шеи или щиколотки.',
  },
  {
    id: 'sm',
    label: 'Небольшой',
    range: '5–10 см',
    price: '6–8 тыс. ₽',
    priceRangeFull: '6 000 – 8 000 ₽',
    value: 'Небольшой (5–10 см, 6 000 – 8 000 ₽)',
    description:
      'Выразительные цветы, тонкая графика, гравюрная миниатюра и лаконичный орнамент для предплечья, плеча, ключицы или голени.',
  },
  {
    id: 'md',
    label: 'Средний',
    range: '10–15 см',
    price: '9–11 тыс. ₽',
    priceRangeFull: '9 000 – 11 000 ₽',
    value: 'Средний (10–15 см, 9 000 – 11 000 ₽)',
    description:
      'Детализированные ботанические композиции, шипастый орнамент и сюжетная графика для бедра, плеча, предплечья или спины.',
  },
  {
    id: 'lg',
    label: 'Крупный',
    range: '15+ см',
    price: 'индивидуально',
    priceRangeFull: 'индивидуально',
    value: 'Крупный (15+ см, индивидуальный расчёт)',
    description:
      'Масштабные анатомические проекты для бедра, руки, спины или торса. Стоимость рассчитывается по эскизу, плотности детализации и объёму сеансов.',
  },
];

export const COPY = {
  nav: {
    works: 'Работы',
    booking: 'Запись',
  },
  hero: {
    headline: 'Авторские тату в Санкт-Петербурге',
    subheadline:
      'Тату-мастер Маша (м. Достоевская): ботаника, шипастый орнамент, тонкая графика и гравюра. Индивидуальные эскизы и приватные сеансы один на один.',
    locationLine: 'Санкт-Петербург, м. Достоевская, по записи',
    cityMetroLine: 'Санкт-Петербург, м. Достоевская',
    formatLine: 'По записи один на один',
    startingPrice: 'от 4 000 ₽',
    ctaWorks: 'Работы',
    ctaBook: 'Записаться',
  },
  works: {
    heading: 'Избранные работы',
    allFilter: 'Все',
    categories: {
      botanical: 'Ботаника',
      ornamental: 'Орнамент',
      graphic: 'Графика',
      illustrative: 'Гравюра',
    },
    lightbox: {
      close: 'Закрыть',
      prev: 'Предыдущая работа',
      next: 'Следующая работа',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      ofWord: 'из',
      placementLabel: 'Место',
      techniqueLabel: 'Техника',
      sizeLabel: 'Размер',
      healedBadge: 'Зажившая',
      bookSimilar: 'Хочу похожую',
      ctaBook: 'Записаться на сеанс',
    },
  },
  interlude: {
    line: 'Внимание к линиям тела и тихим деталям',
    careToggle: 'Подготовка и уход',
    careItems: [
      {
        title: 'Перед сеансом',
        body: 'Выспитесь, поешьте за пару часов и приходите в свободной одежде с удобным доступом к зоне.',
      },
      {
        title: 'Эскиз и размер',
        body: 'Индивидуальный рисунок готовится под вашу анатомию, свободные флеши выходят в Telegram и Instagram.',
      },
      {
        title: 'После сеанса',
        body: 'После работы вы получите короткую памятку по заживлению и всегда сможете написать, если появятся вопросы.',
      },
    ],
  },
  trust: {
    items: [
      {
        label: 'Стерильность',
        value: 'Одноразовые иглы и картриджи вскрываются при вас',
      },
      {
        label: 'Пространство',
        value: 'Приватная работа один на один, м. Достоевская',
      },
      {
        label: 'Стоимость',
        value: 'От 4 000 ₽, точная сумма согласуется до сеанса',
      },
    ],
    reviewsLink: 'Отзывы на Яндекс Картах',
  },
  warmLead: {
    eyebrow: 'Свободные флеши и окна',
    heading: 'Если пока присматриваетесь',
    body: 'Свободные авторские эскизы и ближайшие окна на сеанс выходят в Telegram и Instagram. Можно забронировать готовый флеш или написать, чтобы посмотреть актуальные эскизы.',
    channelCta: 'Telegram-канал с флешами',
    directCta: 'Посмотреть свободные флеши',
    directPrefill:
      'Привет, Маша! Хочу посмотреть свободные флеши и ближайшие окна на запись.',
    flashCta: 'Забронировать флеш',
    flashReservedLabel: 'Забронирован',
  },
  booking: {
    heading: 'Запись',
    telegramCta: 'Написать в Telegram',
    instagramCta: 'Instagram Direct',
    instagramCopiedToast: 'Текст скопирован, вставьте в Direct',
    startingPrice: 'от 4 000 ₽',
    pricesLinkLabel: 'Прайс по размерам',
    statusNote: 'Открыта запись',
    responseTime: 'Отвечаю в течение дня',
    prepaymentHint: 'Запись по предоплате, она входит в стоимость сеанса',
    studioFormat:
      'Приватная работа один на один в тату-коворкинге «Гуд Плейс Тату Спот», м. Достоевская',
    reviewsLink: 'Отзывы на Яндекс Картах',
    builderTitle: 'Собрать сообщение',
    steps: [
      { id: 'format', label: 'Формат' },
      { id: 'details', label: 'Детали' },
      { id: 'send', label: 'Отправка' },
    ],
    stepBack: 'Назад',
    stepNext: 'Далее',
    stepSkip: 'Пропустить',
    readyHint: 'Текст скопируется и сразу подставится в чат',
    typeLabel: 'Формат',
    typeOptions: ['Свой эскиз', 'Готовый флеш', 'Пока не решил(а)'],
    placementLabel: 'Место',
    placementPlaceholder: 'бедро, плечо, рука',
    monthLabel: 'Когда удобно',
    monthPlaceholder: 'декабрь, выходные',
    sizeLabel: 'Размер',
    sizeOptions: PRICE_TIERS,
    noteLabel: 'Идея',
    notePlaceholder: 'Ботаника, шипастый орнамент, графика, референсы...',
    referenceLabel: 'Ориентир по работе',
    referenceClear: 'Убрать',
    previewLabel: 'Ваше сообщение',
    copyAndTelegram: 'Открыть в Telegram',
    copyNote: 'Скопировать',
    copied: 'Скопировано',
    templateGreeting: 'Привет, Маша! Хочу записаться на татуировку.',
    templateType: 'Формат',
    templatePlacement: 'Место',
    templateSize: 'Размер',
    templateWhen: 'Удобное время',
    templateDetails: 'Идея',
    templateReference: 'Ориентир',
  },
} as const;

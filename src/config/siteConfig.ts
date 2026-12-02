export interface SizeOption {
  label: string;
  range: string;
  price?: string;
  value: string;
}

export const SITE_CONFIG = {
  artistName: 'Маша',
  brandMarkText: 'Маша',
  city: 'Санкт-Петербург',
  studioNote: 'тату-коворкинг, по записи',
  studio: {
    spaceName: 'Гуд Плейс Тату Спот',
    streetAddress: 'ул. Достоевского, 40-44Б',
    yandexMapsUrl: 'https://yandex.ru/maps/org/gud_pleys_tatu_spot/175728010810',
  },
  socials: {
    telegramHandle: '@mashhket',
    telegramUrl: 'https://t.me/mashhket',
    instagramHandle: '@mashhket',
    instagramUrl: 'https://instagram.com/mashhket',
  },
} as const;

export const COPY = {
  nav: {
    works: 'Работы',
    booking: 'Запись',
  },
  hero: {
    headline: 'Ботаника, орнамент и тихая графика',
    locationLine: 'Санкт-Петербург, по записи',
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
  booking: {
    heading: 'Запись',
    telegramCta: 'Написать в Telegram',
    instagramCta: 'Instagram Direct',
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
    sizeOptions: [
      {
        label: 'Небольшой',
        range: '5–9 см',
        price: '4–5 тыс. ₽',
        value: 'Небольшой (5–9 см, 4 000 – 5 000 ₽)',
      },
      {
        label: 'Средний',
        range: '10–18 см',
        price: '6–8 тыс. ₽',
        value: 'Средний (10–18 см, 6 000 – 8 000 ₽)',
      },
      {
        label: 'Крупный',
        range: '18+ см',
        price: '9–11 тыс. ₽',
        value: 'Крупный (18+ см, 9 000 – 11 000 ₽)',
      },
    ] as SizeOption[],
    noteLabel: 'Идея',
    notePlaceholder: 'Ботаника, шипастый орнамент, графика, референсы...',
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
  },
} as const;

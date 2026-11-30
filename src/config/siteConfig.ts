export type Locale = 'en' | 'ru';

export interface SiteConfig {
  artistName: string;
  brandMarkText: string;
  city: Record<Locale, string>;
  studioNote: Record<Locale, string>;
  bookingStatus: {
    isOpen: boolean;
    label: Record<Locale, string>;
  };
  socials: {
    telegramHandle: string;
    telegramUrl: string;
    instagramHandle: string;
    instagramUrl: string;
    email?: string;
  };
  defaultLocale: Locale;
}

/**
 * Edit this single file to update artist details, city, booking status, and social links.
 */
export const SITE_CONFIG: SiteConfig = {
  artistName: 'Masha',
  brandMarkText: 'MASHA INK',
  city: {
    en: 'Saint Petersburg',
    ru: 'Санкт-Петербург',
  },
  studioNote: {
    en: 'Private studio, by appointment',
    ru: 'Приватная студия, по записи',
  },
  bookingStatus: {
    isOpen: true,
    label: {
      en: 'Books open for December',
      ru: 'Запись открыта на декабрь',
    },
  },
  socials: {
    telegramHandle: '@masha_ink',
    telegramUrl: 'https://t.me/masha_ink',
    instagramHandle: '@masha.ink',
    instagramUrl: 'https://instagram.com/masha.ink',
  },
  defaultLocale: 'en',
};

export interface Dictionary {
  nav: {
    works: string;
    approach: string;
    care: string;
    book: string;
    menu: string;
    close: string;
    skipToContent: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subline: string;
    ctaWorks: string;
    ctaBook: string;
  };
  works: {
    eyebrow: string;
    heading: string;
    intro: string;
    filterAll: string;
    categories: {
      botanical: string;
      ornamental: string;
      graphic: string;
      illustrative: string;
    };
    inspectHint: string;
    lightbox: {
      close: string;
      prev: string;
      next: string;
      zoomIn: string;
      zoomOut: string;
      placementLabel: string;
      techniqueLabel: string;
      ofWord: string;
    };
  };
  approach: {
    eyebrow: string;
    heading: string;
    manifesto: string;
    secondary: string;
    rhythmLabel: string;
    steps: {
      index: string;
      title: string;
      body: string;
    }[];
    flashNoteTitle: string;
    flashNoteBody: string;
    flashLinkLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  booking: {
    eyebrow: string;
    heading: string;
    intro: string;
    directLabel: string;
    telegramCta: string;
    instagramCta: string;
    builderEyebrow: string;
    builderTitle: string;
    builderHint: string;
    placementLabel: string;
    placementPlaceholder: string;
    sizeLabel: string;
    sizeOptions: {
      label: string;
      range: string;
      value: string;
    }[];
    typeLabel: string;
    typeOptions: string[];
    monthLabel: string;
    monthPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    previewLabel: string;
    previewShow: string;
    previewHide: string;
    filledOfWord: string;
    copyAndTelegram: string;
    copyNote: string;
    copied: string;
    templateGreeting: string;
    templateType: string;
    templatePlacement: string;
    templateSize: string;
    templateWhen: string;
    templateDetails: string;
  };
  footer: {
    colophon: string;
    backToTop: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    nav: {
      works: 'Works',
      approach: 'Approach',
      care: 'Care & FAQ',
      book: 'Book',
      menu: 'Menu',
      close: 'Close',
      skipToContent: 'Skip to content',
    },
    hero: {
      headlineLine1: 'Botanical, ornamental',
      headlineLine2: '& quiet graphic ink',
      subline: 'Custom blackwork drawn to follow natural anatomy, texture, and small details.',
      ctaWorks: 'View Selected Works',
      ctaBook: 'Book a Session',
    },
    works: {
      eyebrow: 'Selected Works',
      heading: 'Specimen Plates',
      intro:
        'Botanical blackwork, organic thorny ornament, and graphic illustration shaped to the body.',
      filterAll: 'All Plates',
      categories: {
        botanical: 'Botanical Blackwork',
        ornamental: 'Organic Ornament',
        graphic: 'Graphic Blackwork',
        illustrative: 'Engraved Illustration',
      },
      inspectHint: 'Inspect plate',
      lightbox: {
        close: 'Close lightbox',
        prev: 'Previous work',
        next: 'Next work',
        zoomIn: 'Zoom in',
        zoomOut: 'Reset zoom',
        placementLabel: 'Placement',
        techniqueLabel: 'Technique',
        ofWord: 'of',
      },
    },
    approach: {
      eyebrow: 'Practice & Approach',
      heading: 'Noticing little things',
      manifesto:
        'Each tattoo starts with how a line sits on the body: the turn of a shoulder, the bend of a stem, and the balance between fine stipple and dense black ink.',
      secondary:
        'Sessions take place in a quiet private studio. Custom botanical studies, thorny ornament, and engraved graphic pieces are refined around your proportions before we begin.',
      rhythmLabel: 'Session Rhythm',
      steps: [
        {
          index: '01',
          title: 'Idea & Reference',
          body: 'Send a message on Telegram or Instagram with your placement, rough size, and any references you like.',
        },
        {
          index: '02',
          title: 'Sketch & Fit',
          body: 'A custom drawing is prepared for your natural lines and adjusted together until the silhouette sits right.',
        },
        {
          index: '03',
          title: 'Session & Care',
          body: 'An unhurried private appointment followed by written aftercare instructions for clean healing.',
        },
      ],
      flashNoteTitle: 'Available Flash & Drawings',
      flashNoteBody:
        'Small studies and one-off drawings are shared periodically in Telegram and Instagram highlights.',
      flashLinkLabel: 'View current highlights',
    },
    faq: {
      eyebrow: 'Preparation & Aftercare',
      heading: 'Before & After',
      intro: 'Practical notes for a calm session and clean healing.',
      items: [
        {
          question: 'How do booking and pricing work?',
          answer:
            'Every piece is priced individually based on scale, placement, and detail density. Once we agree on the concept and approximate size via DM, I will share an exact estimate and available dates. A small deposit secures your appointment and goes toward the final session cost.',
        },
        {
          question: 'Custom pieces vs. available flash',
          answer:
            'Both are welcome. Custom work is drawn uniquely for you and never repeated. Available flash drawings are posted in Telegram and Instagram highlights and are also tattooed only once unless noted otherwise.',
        },
        {
          question: 'How should I prepare before my session?',
          answer:
            'Get a full night of sleep, eat a proper meal 1 to 2 hours before arriving, and stay hydrated. Avoid alcohol or blood-thinning painkillers for 24 hours prior. Wear loose, comfortable dark clothing that gives easy access to the placement area.',
        },
        {
          question: 'Aftercare essentials',
          answer:
            'At the end of the session, the tattoo is sealed with breathable healing film or a clean wrap. Follow the written instructions provided: wash gently with lukewarm water and mild fragrance-free soap, pat dry with a clean paper towel, and apply a thin layer of unscented moisturizer. Avoid soaking, saunas, heavy sweat, and direct sun for 2 to 3 weeks.',
        },
        {
          question: 'Healed work & touch-ups',
          answer:
            'Fine blackwork and stipple shading settle over 4 to 6 weeks. Send a daylight photo once healed. If any small line needs a touch-up within the first few months, we will arrange a quick visit.',
        },
      ],
    },
    booking: {
      eyebrow: 'Booking & Contact',
      heading: 'Leave a Note',
      intro:
        'Write directly on Telegram or Instagram. If you want a quick structure for your first message, use the note builder below.',
      directLabel: 'Direct Message',
      telegramCta: 'Message on Telegram',
      instagramCta: 'Instagram DM',
      builderEyebrow: 'Optional Helper',
      builderTitle: 'Compose a booking note',
      builderHint: 'Fill in what you already know. Everything else is optional.',
      placementLabel: 'Placement',
      placementPlaceholder: 'e.g. thigh, shoulder, forearm',
      sizeLabel: 'Approx. scale',
      sizeOptions: [
        { label: 'Small', range: '5 to 9 cm', value: 'Small (5 to 9 cm)' },
        { label: 'Medium', range: '10 to 18 cm', value: 'Medium (10 to 18 cm)' },
        { label: 'Large', range: '18+ cm', value: 'Large (18+ cm)' },
      ],
      typeLabel: 'Direction',
      typeOptions: ['Custom piece', 'Available flash', 'Not sure yet'],
      monthLabel: 'Preferred timing',
      monthPlaceholder: 'e.g. December, weekends',
      noteLabel: 'Mood or idea',
      notePlaceholder: 'Botanicals, thorny ornament, graphic ink, references…',
      previewLabel: 'Message preview',
      previewShow: 'Show',
      previewHide: 'Hide',
      filledOfWord: 'of',
      copyAndTelegram: 'Copy & Open Telegram',
      copyNote: 'Copy note',
      copied: 'Copied to clipboard',
      templateGreeting: 'Hi Masha! I would like to book a tattoo session.',
      templateType: 'Direction',
      templatePlacement: 'Placement',
      templateSize: 'Scale',
      templateWhen: 'Preferred timing',
      templateDetails: 'Idea',
    },
    footer: {
      colophon: 'Botanical, ornamental, and quiet graphic blackwork.',
      backToTop: 'Back to top',
    },
  },
  ru: {
    nav: {
      works: 'Работы',
      approach: 'Подход',
      care: 'Уход и FAQ',
      book: 'Запись',
      menu: 'Меню',
      close: 'Закрыть',
      skipToContent: 'Перейти к содержанию',
    },
    hero: {
      headlineLine1: 'Ботаника, орнамент',
      headlineLine2: 'и тихая графика',
      subline: 'Чёрная графика и ботанический блэкворк, выстроенные по линиям тела и мелким деталям.',
      ctaWorks: 'Избранные работы',
      ctaBook: 'Записаться на сеанс',
    },
    works: {
      eyebrow: 'Избранные работы',
      heading: 'Гербарные листы',
      intro:
        'Ботанический блэкворк, органичные шипастые орнаменты и гравюрная графика, собранные под анатомию.',
      filterAll: 'Все работы',
      categories: {
        botanical: 'Ботанический блэкворк',
        ornamental: 'Органичный орнамент',
        graphic: 'Графический блэкворк',
        illustrative: 'Гравюрная графика',
      },
      inspectHint: 'Рассмотреть ближе',
      lightbox: {
        close: 'Закрыть просмотр',
        prev: 'Предыдущая работа',
        next: 'Следующая работа',
        zoomIn: 'Приблизить',
        zoomOut: 'Сбросить масштаб',
        placementLabel: 'Расположение',
        techniqueLabel: 'Техника',
        ofWord: 'из',
      },
    },
    approach: {
      eyebrow: 'Практика и подход',
      heading: 'Замечать мелочи',
      manifesto:
        'Каждая работа начинается с того, как линия ложится на тело: изгиб плеча, направление стебля и баланс между тонким випшейдингом и глубоким чёрным.',
      secondary:
        'Сеансы проходят в спокойной приватной студии. Ботанические эскизы, шипастые орнаменты и гравюрная графика дорабатываются под вашу анатомию до начала работы.',
      rhythmLabel: 'Ритм сеанса',
      steps: [
        {
          index: '01',
          title: 'Идея и референсы',
          body: 'Напишите в Telegram или Instagram: расскажите о месте, примерном размере и референсах, которые вам близки.',
        },
        {
          index: '02',
          title: 'Эскиз и посадка',
          body: 'Индивидуальный рисунок готовится под ваши линии тела и уточняется вместе до точного силуэта.',
        },
        {
          index: '03',
          title: 'Сеанс и заживление',
          body: 'Спокойный сеанс в приватной студии и понятная памятка по уходу для чистого заживления.',
        },
      ],
      flashNoteTitle: 'Свободные эскизы',
      flashNoteBody:
        'Небольшие зарисовки и свободные эскизы регулярно появляются в актуальном в Telegram и Instagram.',
      flashLinkLabel: 'Смотреть свободные эскизы',
    },
    faq: {
      eyebrow: 'Подготовка и уход',
      heading: 'До и после',
      intro: 'Короткие ориентиры для спокойного сеанса и чистого заживления.',
      items: [
        {
          question: 'Как проходит запись и расчёт стоимости?',
          answer:
            'Стоимость рассчитывается индивидуально по размеру, расположению и плотности детализации. После обсуждения идеи в переписке я сориентирую по цене и свободным датам. Небольшая предоплата закрепляет за вами день сеанса и входит в итоговую сумму.',
        },
        {
          question: 'Индивидуальный эскиз или свободный флеш?',
          answer:
            'Возможны оба варианта. Индивидуальные эскизы создаются специально под вас и не повторяются. Свободные флеши публикуются в Telegram и Instagram и также бьются в единственном экземпляре.',
        },
        {
          question: 'Как подготовиться к сеансу?',
          answer:
            'Хорошо выспитесь, плотно поешьте за 1–2 часа до встречи и пейте достаточно воды. За сутки лучше отказаться от алкоголя и разжижающих кровь обезболивающих. Наденьте свободную тёмную одежду с удобным доступом к зоне нанесения.',
        },
        {
          question: 'Основной уход после сеанса',
          answer:
            'После сеанса татуировка закрывается заживляющей плёнкой или чистой повязкой. Далее следуйте памятке: мягкое промывание тёплой водой с нейтральным мылом без отдушек, промакивание бумажным полотенцем и тонкий слой увлажняющего крема. На 2–3 недели исключите ванны, баню, активный пот и прямое солнце.',
        },
        {
          question: 'Заживление и коррекция',
          answer:
            'Тонкий блэкворк и напыление полностью усаживаются за 4–6 недель. Пришлите фото при дневном свете после заживления. Если где-то понадобится деликатная коррекция, мы спокойно назначим короткую встречу.',
        },
      ],
    },
    booking: {
      eyebrow: 'Запись и контакты',
      heading: 'Написать заметку',
      intro:
        'Напишите напрямую в Telegram или Instagram. Чтобы ничего не забыть в первом сообщении, можно собрать короткую заметку ниже.',
      directLabel: 'Написать напрямую',
      telegramCta: 'Написать в Telegram',
      instagramCta: 'Директ Instagram',
      builderEyebrow: 'Помощник',
      builderTitle: 'Собрать сообщение для записи',
      builderHint: 'Заполните то, что уже знаете. Остальное можно пропустить.',
      placementLabel: 'Место',
      placementPlaceholder: 'например: бедро, плечо, рука',
      sizeLabel: 'Примерный размер',
      sizeOptions: [
        { label: 'Небольшой', range: '5–9 см', value: 'Небольшой (5–9 см)' },
        { label: 'Средний', range: '10–18 см', value: 'Средний (10–18 см)' },
        { label: 'Крупный', range: '18+ см', value: 'Крупный (18+ см)' },
      ],
      typeLabel: 'Формат',
      typeOptions: ['Индивидуальный эскиз', 'Свободный флеш', 'Пока не решил(а)'],
      monthLabel: 'Удобное время',
      monthPlaceholder: 'например: декабрь, выходные',
      noteLabel: 'Идея или настроение',
      notePlaceholder: 'Ботаника, шипастый орнамент, графика, референсы…',
      previewLabel: 'Черновик',
      previewShow: 'Показать',
      previewHide: 'Скрыть',
      filledOfWord: 'из',
      copyAndTelegram: 'Скопировать и открыть Telegram',
      copyNote: 'Скопировать текст',
      copied: 'Скопировано',
      templateGreeting: 'Привет, Маша! Хочу записаться на сеанс тату.',
      templateType: 'Формат',
      templatePlacement: 'Место',
      templateSize: 'Размер',
      templateWhen: 'Удобное время',
      templateDetails: 'Идея',
    },
    footer: {
      colophon: 'Ботанический блэкворк, орнамент и тихая графика.',
      backToTop: 'Наверх',
    },
  },
};

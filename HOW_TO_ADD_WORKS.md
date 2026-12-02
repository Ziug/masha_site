# Как добавить новые работы и флеши (за 30 секунд)

Портфолио и полка свободных флешей устроены так, чтобы добавлять новые фото без правки вёрстки.

## 1. Добавить новую татуировку (`src/data/works.ts`)

1. Положите фото в `src/assets/tattoos/` (JPG или WebP, желательно 900–1400 px по ширине).
2. При желании добавьте WebP-превью для карточки (`card`) и миниатюры (`thumb`) в `src/assets/tattoos/optimized/`.
3. Откройте `src/data/works.ts`, импортируйте фото вверху файла и добавьте объект в массив `WORKS`:

```ts
{
  id: 'dried-fern',
  title: 'Сухой папоротник',
  image: work10,
  card: work10Card, // опционально
  thumb: work10Thumb, // опционально
  alt: 'Тонкая ботаническая татуировка папоротника на предплечье',
  placement: 'Предплечье',
  category: 'botanical', // 'botanical' | 'ornamental' | 'graphic' | 'illustrative'
  technique: 'Тонкий контур и мягкий випшейдинг',
  note: 'Гербарный лист папоротника по естественной линии предплечья.',
  healed: true, // добавьте true для зажившей работы
  approxSize: '10–15 см', // опционально
  aspect: 'portrait', // 'portrait' | 'square' | 'landscape'
},
```

## 2. Добавить свободный флеш (`src/data/flashes.ts`)

1. Положите изображение эскиза в `src/assets/flashes/` и импортируйте в `src/data/flashes.ts`.
2. Добавьте объект в массив `FLASH_PREVIEW`:

```ts
{
  id: 'thorn-iris-flash',
  title: 'Шипастый ирис',
  image: flash01,
  alt: 'Свободный ботанический эскиз шипастого ириса в чёрной графике',
  category: 'botanical',
  approxSize: '10–12 см',
  price: '9 000 ₽',
  placementHint: 'Предплечье, плечо, голень',
  status: 'available', // 'available' | 'reserved'
},
```

## 3. Обновить цены, статус записи или Telegram-канал (`src/config/siteConfig.ts`)

В `src/config/siteConfig.ts` собраны все ключевые настройки:
- `SITE_CONFIG.bookingWindow` — статус записи (`statusLabel`) и время ответа (`responseTime`)
- `SITE_CONFIG.socials.telegramChannelUrl` и `telegramChannelHandle` — ссылка на Telegram-канал со свободными флешами и окнами
- `PRICE_TIERS` — 4-ступенчатый прайс по размерам (используется одновременно в конструкторе записи и на `/prices/`)

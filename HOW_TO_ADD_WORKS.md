# How to Add New Tattoo Works (30 Seconds)

The portfolio is designed so adding 3–4 new photos tomorrow requires zero layout tweaks:
- The editorial 12-column spread automatically re-balances for any number of works (4, 5, 6, 7, 8, 9+ — never leaving an awkward orphan card).
- Category filter pills (`All`, `Botanical`, `Ornamental`, `Graphic`, `Illustrative`) automatically appear once you reach **7 or more works**.

## Steps

1. **Drop your image file** into `src/assets/tattoos/` (JPG or WebP, ideally 900–1400px wide, `3:4` portrait).
2. **Open** `src/data/works.ts`.
3. **Import** the photo at the top of the file:
   ```ts
   import work05 from '../assets/tattoos/work-05-my-piece.jpg';
   ```
4. **Append one entry** to the `WORKS` array:
   ```ts
   {
     id: 'dried-fern',
     title: {
       en: 'Dried Fern Study',
       ru: 'Сухой папоротник',
     },
     image: work05,
     alt: {
       en: 'Fine-line botanical fern tattoo on the forearm',
       ru: 'Тонкая ботаническая татуировка папоротника на предплечье',
     },
     placement: {
       en: 'Forearm',
       ru: 'Предплечье',
     },
     category: 'botanical', // 'botanical' | 'ornamental' | 'graphic' | 'illustrative'
     technique: {
       en: 'Fine line & stipple shading',
       ru: 'Тонкий контур и напыление',
     },
     note: {
       en: 'Delicate pressed-herbarium fern drawn along the forearm.',
       ru: 'Деликатный гербарный лист папоротника по линии предплечья.',
     },
     aspect: 'portrait',
   },
   ```

## Updating Contact / City / Booking Status

Open `src/config/siteConfig.ts` to change:
- `artistName`, `brandMarkText`, `city`
- `bookingStatus` (`isOpen` and month label)
- `socials` (Telegram handle/URL, Instagram handle/URL)

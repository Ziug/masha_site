# SEO Phase 3 Implementation Plan — Non-Geo Authority, Guides, Placements & Metro Expansion

> **Target Site:** `https://mashkettattoo.ru/`  
> **Context Docs to Read First:** `DESIGN_BRIEF.md`, `SEO-AUDIT.md` (Sections 8–9), `src/routes.ts`, `src/data/styles.ts`, `src/data/works.ts`, `src/config/siteConfig.ts`.  
> **Design Constraint:** Strictly preserve the existing nocturnal gothic-botanical editorial aesthetic (dark forest `#131B16`, bone `#E8E0D2`, brass accents, `Viaoda Libre` display + `Golos Text` body, zero generic SaaS cards or spammy keyword stuffing).  
> **Current State:** 13 prerendered static routes (`/` through `/terms/`). Already ranking **#1** for `тату достоевская` and `тату маша`, **#2** for `тату спб готика`, **#7** for `тату спб гравюр`.  
> **Phase 3 Goal:** Grow from **13 → 24 prerendered routes** to capture non-geo Russian queries (`тату цветы`, `тату готика`, `тату ботаника`, `тату гравюра`, `тату цены`, `тату как сделать`, `больно ли делать тату`, `заживление тату по дням`, `тату на бедре/плече/руке/шее`) and adjacent metro queries (`тату владимирская`, `тату лиговский`).

---

## 1. Style & Motif Expansion (Non-Geo Queries)

### 1.1 Add `/styles/cvety/` (`тату цветы`, `тату лилии`, `тату розы`, `тату полевые цветы`)
- **Files:** `src/data/styles.ts`, `src/routes.ts`, `src/App.tsx`, `src/pages/StylePage.tsx`, `src/pages/WorksPage.tsx`, `public/llms.txt`
- **Slug & Route:**
  - Add `'cvety'` to `StyleSlug` and `'style-cvety'` to `RouteId` in `src/routes.ts`.
  - Path: `/styles/cvety/`
  - `<title>`: `Тату цветы — фото, эскизы, значения и цены в СПб | Маша`
  - `<h1>`: `Тату цветы`
  - Meta description (~150 chars): `Цветочные татуировки в Санкт-Петербурге: тёмные лилии, розы, шипы и полевые травы в тонкой графике и блэкворке. Фото работ, значения и запись к Маше.`
- **Content (`STYLES_DATA.cvety`):**
  - **800–1,000 words** of authentic Russian editorial prose covering:
    - Why dark botanical/floral tattoos age well (line weight, negative space, whipshading)
    - Flower meanings & motifs (лилии, розы, дикие травы, папоротник, шипы)
    - Anatomy & placement advice (бедро, ключица, предплечье, плечо, рёбра)
    - Sketch process (custom sketch tailored to body lines vs. free flashes)
    - 5 style-specific FAQ items (`FAQPage` JSON-LD)
  - Curate matching real works from `src/data/works.ts` via `workIds` (`thorny-lilies`, floral/botanical works) + cross-links to `botanika`, `gotika`, `grafika`, `gravyura`, `ornament`.
  - Ensure grid layouts on `WorksPage.tsx` (now 6 style cards → clean `sm:grid-cols-2 lg:grid-cols-3`) and `StylePage.tsx` ("Другие направления" 5 sibling cards) have zero awkward orphan cards.

### 1.2 Front-Load Non-Geo Keywords & Add Symbolism Sections to Existing Style Pages
- **Files:** `src/routes.ts`, `src/data/styles.ts`, `src/pages/StylePage.tsx`
- Update `<title>` tags so the pure non-geo query comes **first**, followed by SPb & brand:
  - `/styles/botanika/`: `Тату ботаника — фото, особенности стиля и цены в СПб | Маша`
  - `/styles/gotika/`: `Тату готика — готическая графика, шипы и цены в СПб | Маша`
  - `/styles/gravyura/`: `Тату гравюра — фото, штриховка и цены в СПб | Маша`
  - `/styles/ornament/`: `Тату орнамент — органичный блэкворк, шипы и цены в СПб | Маша`
  - `/styles/grafika/`: `Тату графика — тонкие линии, випшейдинг и цены в СПб | Маша`
- Add an optional `symbolism?: { heading: string; paragraphs: string[] }` block in `StylePageData` and populate it for `botanika`, `gotika`, `gravyura`, and `cvety` (adds ~150–200 words of high-value non-geo informational depth without hurting visual rhythm).

---

## 2. Body-Placement Landing Pages (`/mesta/*` — 4 New Routes)

Matches the real placements in `src/data/works.ts` and targets high-intent Russian placement queries (`тату на бедре`, `тату на плече`, `тату на руке`, `тату на шее`).

- **New Files:**
  - `src/data/placements.ts` (typed data model `PlacementSlug`, `PlacementPageData`, `PLACEMENTS_DATA`, `PLACEMENT_LIST`)
  - `src/pages/PlacementPage.tsx` (reuses the same editorial layout, gallery lightbox, FAQ accordion, and booking CTA as `StylePage.tsx`)
- **4 Routes to Add in `src/routes.ts` & `src/App.tsx`:**
  1. `/mesta/na-bedre/` — `<title>Тату на бедре — фото, идеи, боль и цены в СПб | Маша</title>`, `<h1>Тату на бедре</h1>`
  2. `/mesta/na-pleche/` — `<title>Тату на плече — фото, эскизы, анатомия и цены в СПб | Маша</title>`, `<h1>Тату на плече</h1>`
  3. `/mesta/na-ruke/` — `<title>Тату на руке и предплечье — фото, стили и цены в СПб | Маша</title>`, `<h1>Тату на руке и предплечье</h1>`
  4. `/mesta/na-shee/` — `<title>Тату на шее — фото, особенности заживления и цены в СПб | Маша</title>`, `<h1>Тату на шее</h1>`
- **Per-Page Content (~600–800 words each):**
  - Matching real tattoos from `src/data/works.ts`
  - Anatomy & composition tips (how botanicals/ornaments flow on that body zone)
  - Pain level & session duration expectations
  - Clothing/prep & healing specifics for that zone
  - 4–5 placement-specific FAQs (`FAQPage` + `BreadcrumbList` + `TattooParlor` JSON-LD)
  - Internal links to relevant `/styles/*`, `/prices/`, `/care/`, and `/guides/bolno-li-delat-tatu/`.
- **Internal Linking:** Add a compact «По зонам тела» link row in `Footer.tsx` and on `WorksPage.tsx` so Google discovers all 4 placement pages in 1 click from every page.

---

## 3. Evergreen Guides / Knowledge Hub (`/guides/` — 6 New Routes: 1 Index + 5 Articles)

Captures broad non-geo Russian informational traffic (`тату как сделать`, `больно ли делать тату`, `заживление тату по дням`, `значение тату цветов`, `сколько стоит тату`) and passes internal link equity to `/`, `/prices/`, and `/styles/*`.

- **New Files:**
  - `src/data/guides.ts` (typed data model `GuideSlug`, `GuideData`, `GUIDES_DATA`, `GUIDE_LIST`)
  - `src/pages/GuidesIndexPage.tsx` (`/guides/` hub listing all 5 guides in clean editorial layout)
  - `src/pages/GuidePage.tsx` (article template with table of contents, structured `<h2>`/`<h3>`, callout boxes, FAQ, related guides, and subtle Telegram booking CTA at the bottom)
- **Routes to Add in `src/routes.ts` & `src/App.tsx`:**
  1. `/guides/` — `<title>Гид по татуировкам — подготовка, боль, уход и цены | Маша СПб</title>`, `<h1>Гид по татуировкам</h1>`
  2. `/guides/kak-sdelat-tatu/` — `<title>Как сделать тату: пошаговый гид для первого раза | Маша СПб</title>`, `<h1>Как сделать тату: пошаговый гид</h1>` *(targets `тату как сделать`, `первая татуировка`)*
  3. `/guides/bolno-li-delat-tatu/` — `<title>Больно ли делать тату: карта боли по частям тела | Маша СПб</title>`, `<h1>Больно ли делать тату: карта боли</h1>`
  4. `/guides/zazhivlenie-tatu-po-dnyam/` — `<title>Заживление тату по дням: уход, плёнка и частые ошибки | Маша СПб</title>`, `<h1>Заживление тату по дням</h1>`
  5. `/guides/znachenie-tatu-cvetov/` — `<title>Значение тату цветов и ботаники: лилии, розы, шипы, папоротник | Маша</title>`, `<h1>Значение тату цветов и растений</h1>`
  6. `/guides/skolko-stoit-tatu/` — `<title>Сколько стоит тату: от чего зависит цена татуировки | Маша СПб</title>`, `<h1>Сколько стоит сделать татуировку</h1>`
- **Content & Schema Requirements:**
  - **1,000–1,400 words** per guide, written in Masha's calm, authoritative, non-clickbait Russian voice.
  - JSON-LD per guide: `Article` (with `author: { "@id": ARTIST_ID }`, `publisher: { "@id": STUDIO_ID }`, `datePublished`, `dateModified`, `inLanguage: "ru-RU"`) + `BreadcrumbList` + `FAQPage`.
  - Every guide must include **3–5 natural contextual internal links** pointing to `/styles/cvety/`, `/styles/botanika/`, `/styles/gotika/`, `/prices/`, `/care/`, `/mesta/*`, and `/contacts/`.
  - Add a subtle `Гид` link in `Header.tsx` (or mobile drawer + `Footer.tsx`) and cross-link from `CarePage.tsx` and `PricesPage.tsx`.

---

## 4. `/prices/` SEO Polish (Preserving Art-Gallery Positioning)

- **Marketing Decision (IMPORTANT):**
  - **DO** keep the transparent approximate size-range table (`до 5 см: 4–5 тыс. ₽`, `5–10 см: 6–8 тыс. ₽`, `10–15 см: 9–11 тыс. ₽`, `15+ см: индивидуально`) + Masha's disclaimer. Her prices are very competitive for SPb and pre-qualify leads.
  - **DO NOT** put fixed price tags onto individual artwork cards in the gallery—keep the portfolio feeling like art, not a price catalog.
- **On-Page SEO Updates (`src/routes.ts`, `src/pages/PricesPage.tsx`):**
  - Update `<title>` to front-load the non-geo keyword: `Тату цены — сколько стоит сделать татуировку в СПб | Маша`
  - Add a prominent, low-friction CTA right below the size table: **«Пришлите идею и примерный размер — назову точную цену за 5 минут»** (links to Telegram with `trackGoal('click_telegram', { source: 'prices_quote' })`).
  - Add a contextual link to `/guides/skolko-stoit-tatu/` («Подробно о том, из чего складывается цена татуировки»).

---

## 5. Adjacent Metro Optimization (`тату владимирская`, `тату лиговский`)

- **File:** `src/pages/ContactsPage.tsx`, `src/routes.ts`
- We are already **#1 for `тату достоевская`**. Expand `/contacts/` cleanly (no spammy doorway pages!) with two dedicated `<h2>` walking-route blocks:
  - `<h2>Тату у м. Владимирская (5 минут пешком)</h2>` — exact walking route from Владимирская exit to ул. Достоевского, 40-44Б.
  - `<h2>Тату рядом с м. Лиговский проспект (7–8 минут пешком)</h2>` — exact walking route from Лиговский проспект exit via ул. Разъезжая / ул. Достоевского, landmarks, and parking notes.
- Add 2 local FAQs to `/contacts/` (`FAQPage` schema): *«Как дойти от метро Владимирская?»* and *«Как добраться от метро Лиговский проспект?»*.

---

## 6. Build, Prerender & Verification Checklist

1. **Prerender & Sitemap:**
   - Ensure `scripts/prerender.mjs` automatically iterates `ROUTES` from `src/routes.ts` so all **24 routes** prerender into `dist/<path>/index.html` and are written into `dist/sitemap.xml` and `public/sitemap.xml`.
   - Sync `public/llms.txt` with the new `/styles/cvety/`, `/mesta/*`, and `/guides/*` routes.
2. **Code Quality & Performance:**
   - Lazy-load `GuidePage`, `GuidesIndexPage`, `PlacementPage` via `React.lazy` in `src/App.tsx` (or keep SSR-safe imports) so the homepage JS bundle does not grow.
   - Verify `npm run build` exits with code **0** (`tsc -b`, Vite client build, SSR build, prerender all 24 routes).
3. **SEOmator Verification:**
   - Run `seomator audit` locally (or against live HTTPS after deploy) on `/`, `/styles/cvety/`, `/mesta/na-bedre/`, `/guides/kak-sdelat-tatu/`, `/prices/`, and `/contacts/` to verify:
     - **0 critical failures** on content, schema, headings, canonicals, and accessibility
     - `Article` + `FAQPage` + `BreadcrumbList` + `TattooParlor` valid JSON-LD
     - Every new route listed in `sitemap.xml` with `200 OK`
4. **Post-Deploy (Back in SEO Chat / Playwriter):**
   - Commit & push to `main` → verify GitHub Pages deploy → re-submit the **24-page `sitemap.xml`** in Google Search Console → request priority indexing for `/styles/cvety/`, `/guides/kak-sdelat-tatu/`, `/prices/`, and `/contacts/`.

---

## 7. Non-Code Off-Page Checklist (Owner Action — Required for Non-Geo Top 5)

Code alone gets you Top 1–5 on local SPb queries; beating 10-year-old domains on non-geo queries (`тату цветы`, `тату готика`, `тату цены`) requires external links & brand signals:
- [ ] **Pinterest:** Create a business account and pin all 9 works with Russian keyword titles linking directly to `/styles/cvety/`, `/styles/botanika/`, `/styles/gotika/`, `/styles/gravyura/`.
- [ ] **VK (ВКонтакте):** Create a public group (`Тату в СПб — Маша | Ботаника, готика, графика`) linking to `https://mashkettattoo.ru/`.
- [ ] **Free Maps (0 ₽):** Register **Яндекс Карты** (`business.yandex.ru`), **2GIS** (`account.2gis.com`), and **Google Business Profile** (`business.google.com`) mentioning *Достоевская / Владимирская / Лиговский проспект* + `https://mashkettattoo.ru/`.
- [ ] **Directories:** Add `https://mashkettattoo.ru/` to **iNKPPL.com**, **Zoon.ru**, **Profi.ru**, **Яндекс Услуги**, **Avito Услуги**.
- [ ] **Reviews:** Collect 15–30+ client reviews mentioning *«тату»*, *«СПб»*, *«Достоевская»*, and the style (*«ботаника»*, *«готика»*, *«цветы»*) with healed photos.

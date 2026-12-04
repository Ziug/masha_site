# SEO Audit & Growth Blueprint — `mashkettattoo.ru`

> **Audit Date:** 2026-12-02  
> **Target Domain:** `https://mashkettattoo.ru/`  
> **Tool:** `seomator audit https://mashkettattoo.ru --cwv --format llm --no-save` (v8.0.1 + Playwright Chromium)  
> **Goal:** Rank Top 5 in Saint Petersburg (SPb) for `"спб тату"` and high-intent niche tattoo queries (`"тату ботаника спб"`, `"тату графика спб"`, `"тату орнамент спб"`, `"тату гравюра спб"`).  
> **Purpose of this document:** Self-contained reference for future sessions covering technical fixes, site architecture & page split, SPb competitor analysis, analytics, legal/ToS compliance (152-ФЗ), and local off-page SEO.

---

## 1. Executive Summary — Live SEOmator CWV Audit

| Metric | Value |
| :--- | :--- |
| **Overall Score** | **49 / 100 (Grade F)** *(uncapped: 86/100)* |
| **Score Cap Triggered** | `thin-content` (ceiling 49): *"The page has 11 words of main content: too little for a search engine to match to any query."* |
| **Rule Breakdown** | `256 passed` · `26 critical failures` · `37 warnings` · `65 not measured` |
| **Pages Crawled** | `1` (single-page client-rendered React SPA) |

### Category Scores

| Category | Score | Critical | Warnings | Primary Cause |
| :--- | :---: | :---: | :---: | :--- |
| **Social / OG** | **19** | 5 | 3 | Missing `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`, social profile schema |
| **AI / GEO Readiness** | **45** | 2 | 4 | Empty raw HTML (`0` semantic tags), no `llms.txt`, thin prose |
| **Security** | **70** | 5 | 6 | `Enforce HTTPS` not yet enabled (`http://` returns 200, no HSTS), missing `X-Frame-Options`, `X-Content-Type-Options`, `CSP` (GitHub Pages limitation) |
| **JavaScript / SSR** | **77** | 3 | 1 | Pure CSR (`<div id="root"></div>`), H1 & content only appear after JS runs, no canonical in raw or rendered DOM |
| **Structured Data** | **77** | 1 | 1 | Zero JSON-LD (`TattooParlor`, `Person`, `FAQPage`, `WebSite`, `BreadcrumbList`) |
| **E-E-A-T / Trust** | **81** | 0 | 4 | Missing About page, Contact details/address/metro, Author bio, Privacy Policy |
| **Core SEO** | **84** | 3 | 2 | Missing `<h1>` in raw HTML, missing `<link rel="canonical">`, meta description 119 chars (<120), no «тату»/«СПб» in `<title>` or `<h1>` |
| **Content** | **88** | 3 | 0 | 0 words in raw HTML, 11 words of main prose, 0% text-to-HTML ratio |
| **Performance** | **90** | 2* | 8 | **269 KiB unused JS** (`perf-unused-js`), **7 PNGs >100 KB** (`thorny_branch.png` 283 KB, `purple_parrot_tulips.png` 266 KB, `autumn_ivy_branch.png` 254 KB, `flowering_green_vine.png` 243 KB, `green_leafy_vine.png` 191 KB), **6 oversized images** (~263 KiB wasted), 600s cache TTL, 733ms TTFB, gzip instead of Brotli |
| **Technical** | **94** | 3 | 2 | `robots.txt` 404, `sitemap.xml` 404, both `www` and non-`www` return 200 without 301 redirect |
| **Accessibility** | **94** | 3 | 2 | Missing `<main>` in raw HTML, axe `nested-interactive` (1 element), axe `color-contrast-enhanced` (5 elements) |
| **URL / Mobile / i18n / HTML** | **100** | 0 | 0 | Clean root domain `mashkettattoo.ru`, valid `lang="ru"`, valid viewport |

### Top Critical Issues to Fix First
1. **Pure CSR (`js-ssr-check`, `js-rendered-content`, `core-h1-present`, `content-word-count`)**: Raw `index.html` only contains `<div id="root"></div>`. Crawlers (especially Yandex, Telegram/VK preview bots, AI search engines) see 0 words, 0 headings, and 0 links.
2. **Thin Content Cap (`thin-content` ceiling 49)**: Even after JS executes, the site has only ~11 words of main paragraph prose and only 4 portfolio items in `src/data/works.ts`.
3. **Missing Primary Keywords in `<title>` and `<h1>`**:
   - Current `<title>`: `Маша — ботаника, орнамент и графика` (missing **«тату»** and **«СПб»**).
   - Current `<h1>`: `Ботаника, орнамент и тихая графика` (missing **«тату»** and **«СПб»**).
4. **No `robots.txt`, `sitemap.xml`, or `<link rel="canonical">`** (all 404 / missing).
5. **No JSON-LD Structured Data** (`TattooParlor`, `Person`, `FAQPage`, `BreadcrumbList`).
6. **No Open Graph / Twitter Meta Tags** (links shared in Telegram/VK/Instagram show blank cards).
7. **HTTP → HTTPS & `www` → non-`www` Redirects**: `http://mashkettattoo.ru/` returns `200` instead of `301` → `https://mashkettattoo.ru/`. Enable **Enforce HTTPS** in GitHub Pages and add `public/CNAME`.
8. **Asset Bloat**: 269 KiB unused JS on initial load + ~1.2 MB of uncompressed decorative PNGs (`src/assets/flora/*.png`) + 6 oversized images (~263 KiB wasted).
9. **Accessibility (`axe`)**: 1 `nested-interactive` control and 5 low-contrast elements.

---

## 2. SPb Tattoo Market & Competitor Analysis

### Market Landscape (Saint Petersburg)
Saint Petersburg is one of the most competitive tattoo markets in Russia. Search results for broad head terms like **`"спб тату"`** / **`"тату спб"`** are dominated by three layers:

1. **Map Packs (Above Organic #1)**:
   - **Google Maps Local 3-Pack** (Google) and **Яндекс Карты** (Yandex — drives >60% of local Russian search traffic!).
   - Map rankings are determined by: **proximity/district**, **review count & velocity**, **keywords in reviews**, **photo freshness**, and **website link + NAP consistency**.
2. **Aggregators & Directories**:
   - `yandex.ru/maps`, `2gis.ru`, `zoon.ru`, `profi.ru`, `avito.ru`, `yell.ru`, `tattoo-firmika.ru`, `inkppl.com`, `vk.com` communities.
3. **Established Multi-Artist Studios (10+ years, 30–100+ indexed pages)**:
   - **Baraka Tattoo** (`barakatattoo.ru` / `.com`) — operating since 2009, full style pages, artist pages, pricing, blog, hundreds of reviews.
   - **Art of Pain** (`artofpain.ru`) — large studio network, dedicated pages per style, pricing tables, FAQ, strong VK presence.
   - **Mayak Tattoo Collective** (`mayaktattoocollective.ru`) — strong contemporary/graphic/botanical vibe, active on Yandex Maps & socials.
   - **Wunderkammer Tattoo / West End / Roy Tattoo / 812 Tattoo** — strong local authority, central SPb locations, medical/sterility trust signals.
   - **Direct Niche Competitors (Botanical / Fine-line / Graphic in SPb)**:
     - **Garden Tattoo** (ул. Торжковская, fine-line & botanical focus)
     - **RedHead (Полина)** (natural/botanical motifs)
     - Solo artists listed on **iNKPPL** & **VK** (`#татуспб`, `#ботаникататуспб`, `#графикататуспб`).

### SPb Pricing Benchmarks & Masha's Real Prices
Clients in SPb actively search `"тату спб цены"` before messaging an artist.

#### Masha's Actual Price List (Use on `/prices/` & Booking Builder)
> *«Важно помнить, что цена может меняться в зависимости от сложности и размера работы. Здесь представлена примерная стоимость, которая может выйти за тот или иной размер.»*

| Size Bracket | Approximate Price | Notes |
| :--- | :---: | :--- |
| **До 5 см** | **от 4 000 до 5 000 ₽** | Мини-тату / небольшие ботанические и графические работы |
| **От 5 до 10 см** | **от 6 000 до 8 000 ₽** | Средние композиции (запястье, предплечье, ключица, голень) |
| **От 10 до 15 см** | **от 9 000 до 11 000 ₽** | Детализированные проекты, ботаника/орнамент |
| **От 15+ см** | **индивидуально** | Рассчитывается по эскизу, детализации и объёму сеансов |

- **Action for Phase 2:** Sync `COPY.booking.sizeOptions` in `src/config/siteConfig.ts` to match these exact brackets (`до 5 см`, `5–10 см`, `10–15 см`, `15+ см`), and keep her disclaimer prominent on `/prices/`.
- **Market positioning:** Masha's pricing (`4 000 – 11 000 ₽` for up to 15 cm) is **very competitive** for SPb (where big studios typically charge `3 000–5 000 ₽` minimum and `12 000–15 000 ₽` per 3–4h session)—showing transparent ranges on `/prices/` will be a major conversion & SEO advantage!

#### Current Portfolio Inventory
- **9 completed works total** (`work-01` through `work-09` — already added & WebP-optimized in `src/data/works.ts` during Phase 1).
- Because there are 9 works right now, make sure style pages (`/styles/botanika/`, `/styles/ornament/`, `/styles/grafika/`, `/styles/gravyura/`) pair the matching tattoos with **process/sketch explanations, anatomy placement tips, pricing tie-ins, and style-specific FAQ** so every page has 400–600 words of useful Russian content without feeling sparse. Add new works + healed (зажившие) photos as Masha completes new sessions.

### Keyword Strategy — Realistic Path to Top 5

> **Honest reality:** A brand-new solo-artist domain will **not** outrank Baraka, Art of Pain, Zoon, and 2GIS organically for generic `"спб тату"` in month 1. The winning strategy is **Map Pack + Niche Style Dominance → Authority Growth → Head-Term Top 5**.

| Priority | Keyword Cluster | Difficulty | Expected Timeline | Target Page |
| :---: | :--- | :---: | :---: | :--- |
| **P0 (Fastest)** | `"спб тату"` / `"тату салон спб"` **via Google Maps 3-Pack & Yandex Maps** | Medium | 1–3 months (with 30+ reviews) | Google Business Profile + Yandex Business → `/` |
| **P1 (Quick Wins)** | `"тату ботаника спб"`, `"ботанические тату спб"`, `"тату цветы графика спб"` | Low–Medium | 1–3 months | `/styles/botanika/` |
| **P1 (Quick Wins)** | `"тату орнамент спб"`, `"шипастый орнамент тату спб"`, `"блэкворк орнамент спб"` | Low–Medium | 1–3 months | `/styles/ornament/` |
| **P1 (Quick Wins)** | `"тату графика спб"`, `"тонкая графика тату спб"`, `"тату гравюра спб"` | Low–Medium | 1–3 months | `/styles/grafika/` & `/styles/gravyura/` |
| **P1 (Local Metro)** | `"тату мастер <метро/район> спб"` (e.g., Петроградская, Центр, Василеостровская) | Low | 1–2 months | `/` & `/about/` |
| **P2 (High Intent)** | `"тату спб цены"`, `"сколько стоит тату в спб"`, `"записаться на тату спб"` | Medium | 2–4 months | `/prices/` |
| **P2 (Informational)** | `"как подготовиться к тату"`, `"уход за тату после сеанса"`, `"заживление тату"` | Medium | 2–5 months | `/care/` (aftercare guide) |
| **P3 (Head Terms)** | `"спб тату"`, `"тату спб"`, `"тату мастер спб"` (organic) | Very High | 6–12+ months (needs backlinks + reviews + content) | `/` |

---

## 3. Recommended Site Structure & Page Split

### Why Split the Single-Page App?
Right now, the entire site is 1 URL (`/`). Google cannot easily rank 1 thin landing page for 6 different search intents (botanical, ornamental, graphic, engraving, pricing, aftercare, artist bio). Splitting into **dedicated, pre-rendered static HTML pages** multiplies indexable entry points, creates internal linking (eliminating `links-dead-end-pages` and `links-internal-present`), and satisfies E-E-A-T.

### Recommended URL Architecture

```text
https://mashkettattoo.ru/
├── /                        # Главная: Тату в СПб — Маша (Hero, избранные работы, стили, отзывы, быстрая запись)
├── /works/                  # Полное портфолио с фильтрами (12–30+ работ, свежие + зажившие)
├── /styles/
│   ├── /styles/botanika/    # «Тату ботаника в СПб» (400–700 слов, фото работ, эскизы, цены, FAQ)
│   ├── /styles/ornament/    # «Тату орнамент и блэкворк в СПб»
│   ├── /styles/grafika/     # «Тату графика и тонкие линии в СПб»
│   └── /styles/gravyura/    # «Тату гравюра в СПб»
├── /prices/                 # «Цены на тату в СПб» (прозрачная вилка по размерам, что входит, предоплата, коррекция)
├── /care/                   # «Подготовка к сеансу и уход за тату» (расширенный гид + FAQ)
├── /about/                  # «О мастере и студии в СПб» (опыт Маши, стерильность, район/метро, фото студии, отзывы)
├── /privacy/                # «Политика конфиденциальности» (152-ФЗ — обязательна при наличии аналитики/форм)
└── /terms/                  # «Правила записи и сеанса» (предоплата, перенос, возраст 18+, противопоказания)
```

### Technical Architecture (Keep It Fast & Free)
- **Routing + Static Pre-rendering (SSG):**
  - Keep Vite + React, add `react-router-dom` (or lightweight route table) + **build-time pre-rendering** (e.g., a small Node + Playwright/Vite SSR prerender script during `npm run build` that outputs real `dist/index.html`, `dist/prices/index.html`, `dist/styles/botanika/index.html`, etc.).
  - Every route ships **complete static HTML** with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, Open Graph tags, and JSON-LD schema—zero hydration flash, instant indexing by Google, Yandex, and Telegram!
- **Hosting Upgrade Recommendation (Optional, Still \$0):**
  - **Cloudflare Pages** (connected directly to the same GitHub repo) or **Cloudflare DNS proxy** in front of GitHub Pages solves all remaining GitHub Pages limitations automatically:
    - Brotli compression (`perf-brotli`)
    - Custom `_headers` (`X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `CSP`, `Cache-Control: public, max-age=31536000, immutable` on `/assets/*`)
    - Clean `301` redirect from `www.mashkettattoo.ru` → `https://mashkettattoo.ru/`
    - Faster TTFB in Russia/Europe (<200ms vs 733ms).

---

## 4. Technical SEO Blueprint (Ready to Copy-Paste)

### 4.1 `public/CNAME`
```text
mashkettattoo.ru
```

### 4.2 `public/robots.txt`
Includes `Host` and `Clean-param` directives for **Yandex**, plus `Sitemap` for both Google and Yandex:
```text
User-agent: *
Allow: /

User-agent: Yandex
Allow: /
Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&fbclid&gclid /

Host: https://mashkettattoo.ru
Sitemap: https://mashkettattoo.ru/sitemap.xml
```

### 4.3 `public/sitemap.xml`
Generate automatically at build time for every pre-rendered route:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://mashkettattoo.ru/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/works/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/styles/botanika/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/styles/ornament/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/styles/grafika/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/styles/gravyura/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/prices/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/care/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://mashkettattoo.ru/about/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

### 4.4 Homepage Meta Tags & Open Graph (`index.html`)
```html
<title>Тату в СПб — Маша | Ботаника, орнамент и графика</title>
<meta name="description" content="Тату-мастер Маша в Санкт-Петербурге (СПб): ботанический блэкворк, шипастый орнамент, тонкая графика и гравюра. Индивидуальные эскизы, приватная студия. Запись в Telegram." />
<link rel="canonical" href="https://mashkettattoo.ru/" />

<!-- Open Graph (Telegram, VK, WhatsApp, Instagram) -->
<meta property="og:type" content="website" />
<meta property="og:locale" content="ru_RU" />
<meta property="og:site_name" content="Маша — Тату в СПб" />
<meta property="og:url" content="https://mashkettattoo.ru/" />
<meta property="og:title" content="Тату в СПб — Маша | Ботаника, орнамент и графика" />
<meta property="og:description" content="Ботанический блэкворк, органичный орнамент и тонкая графика в Санкт-Петербурге. Приватная студия, запись по эскизам и флешам." />
<meta property="og:image" content="https://mashkettattoo.ru/og-cover.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Тату в СПб — Маша | Ботаника, орнамент и графика" />
<meta name="twitter:description" content="Тату-мастер в Санкт-Петербурге: ботаника, орнамент, тонкая графика и гравюра." />
<meta name="twitter:image" content="https://mashkettattoo.ru/og-cover.jpg" />
```

### 4.5 JSON-LD Structured Data (`TattooParlor` + `Person` + `FAQPage`)
Embed in `<head>` (update `streetAddress`, `postalCode`, `geo`, and `priceRange` once studio details are confirmed):
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TattooParlor",
      "@id": "https://mashkettattoo.ru/#studio",
      "name": "Маша — Тату-студия (Ботаника, орнамент и графика)",
      "url": "https://mashkettattoo.ru/",
      "image": "https://mashkettattoo.ru/og-cover.jpg",
      "description": "Приватная тату-студия в Санкт-Петербурге: ботанический блэкворк, органичный орнамент, тонкая графика и гравюра.",
      "priceRange": "₽₽",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Санкт-Петербург",
        "addressRegion": "Санкт-Петербург",
        "addressCountry": "RU"
      },
      "areaServed": {
        "@type": "City",
        "name": "Санкт-Петербург"
      },
      "sameAs": [
        "https://t.me/mashhket",
        "https://instagram.com/mashhket"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://mashkettattoo.ru/#website",
      "url": "https://mashkettattoo.ru/",
      "name": "Маша — Тату в СПб",
      "inLanguage": "ru-RU"
    }
  ]
}
```

### 4.6 Performance & Accessibility Fixes (Codebase-Specific)
- **Convert decorative flora PNGs to WebP/AVIF** (`src/assets/flora/*.png` are 191–283 KB each → ~20–40 KB in WebP, saving >1 MB).
- **Resize tattoo photos & add responsive `srcset` + explicit `width`/`height`** (`src/assets/tattoos/*.jpg`) to eliminate `images-oversized-delivery` (263 KiB wasted).
- **Reduce unused JS (269 KiB)**: Lazy-load `SpecimenLightbox` and `Booking` step builder (`React.lazy`), and use `LazyMotion` + `domAnimation` from `motion/react` instead of importing the full animation bundle.
- **Google Fonts**: Ensure `&display=swap` is present and self-host or preload critical WOFF2 weights (`Viaoda Libre`, `Golos Text`).
- **Fix `axe` accessibility errors**:
  - Inspect & fix `nested-interactive` (1 element — do not nest `<button>`/`<a>` inside another clickable element).
  - Increase contrast of muted text tokens (`text-muted` on `bg-forest-deep`) to pass WCAG AA/AAA contrast on the 5 flagged elements.

---

## 5. Analytics & Legal / ToS Requirements (Russia)

### 5.1 Analytics & Search Console Setup (Must-Have)
| Tool | Priority | Why | What to Track |
| :--- | :---: | :--- | :--- |
| **Google Search Console** | **P0** | Monitor Google impressions, clicks, indexing, and CWV for `mashkettattoo.ru`. Submit `sitemap.xml`. | Queries (`спб тату`, `тату ботаника спб`), CTR, coverage errors |
| **Яндекс Вебмастер** | **P0** | Essential in Russia; Yandex drives huge local tattoo traffic in SPb. Verify domain + submit `sitemap.xml` + set region = **Санкт-Петербург**. | Regional binding (СПб), indexing, SQI (ИКС) |
| **Яндекс Метрика** | **P0** | Best free analytics for Russian sites (never blocked in RU, includes **Вебвизор** session recordings & click heatmaps!). | Custom goals: `click_telegram`, `click_instagram`, `copy_booking_message`, `open_lightbox`, `view_prices` |
| **Google Analytics 4 (GA4)** | Optional | Nice for Google Ads / cross-checking, but secondary to Yandex Metrika in RU (and adds extra JS weight). | Skip initially or load deferred to keep CWV fast |

### 5.2 Legal, Privacy Policy & ToS (Russian Law — 152-ФЗ)
**Yes — you SHOULD add both `/privacy/` and `/terms/`!**
1. **Политика конфиденциальности (`/privacy/`) — Legally required under 152-ФЗ**:
   - The moment you add **Yandex Metrika** (which sets cookies & collects IP/behavioral data) or any booking form, Russian Federal Law **152-ФЗ «О персональных данных»** requires a visible Privacy Policy link in the footer and a **lightweight Cookie Notice banner** (*«Мы используем файлы cookie и Яндекс.Метрику для улучшения работы сайта»* + «Понятно» button).
   - Bonus: Fixes SEOmator's `eeat-privacy-policy` warning and builds user & Google E-E-A-T trust!
   - Note: Since your booking builder currently only composes a message locally and opens Telegram (doesn't store PII on a backend server), your 152-ФЗ footprint stays minimal and clean—just disclose cookies/analytics and that booking messages are sent directly via Telegram/Instagram.
2. **Правила записи и сеанса (`/terms/`) — Practical ToS for a Tattoo Artist**:
   - Protects Masha and answers client objections upfront:
     - **Возраст 18+** (строго по паспорту).
     - **Предоплата и перенос сеанса** (e.g., за 48 часов предоплата переносится, при отмене в день сеанса — сгорает).
     - **Медицинские противопоказания** (беременность, острые воспаления, кожные заболевания в зоне тату, алкоголь накануне).
     - **Авторские права на индивидуальные эскизы** (эскиз рисуется под конкретного клиента и не повторяется).

---

## 6. Off-Page & Local SEO Playbook (The Real Key to Top 5 for `"спб тату"`)

On-site SEO gets you eligible; **off-page local authority + reviews** puts you in the Top 5.

1. **Google Business Profile (Google Карты)** — *Fastest path to appearing above #1 organic*:
   - Category: **Тату-салон** (`Tattoo shop`)
   - Name: `Маша — Тату студия (ботаника и графика)`
   - Website: `https://mashkettattoo.ru/`
   - Upload **20–30 photos** (fresh + healed tattoos, studio workspace, sterile setup).
   - **Review goal:** Ask every happy client for a 5-star review mentioning *«тату»*, *«СПб»*, and the style (*«ботаника»*, *«графика»*, *«орнамент»*). Target **30–50 reviews** to break into the Google Maps 3-Pack for her district.
2. **Яндекс Бизнес (Яндекс Карты)** — *#1 direct booking channel in SPb*:
   - Fill out 100% of the card (services + prices + photos + Telegram + `https://mashkettattoo.ru/`).
   - Keep uploading new works monthly (Yandex rewards active profiles with the «Хорошее место» badge).
3. **Local Directories & Backlinks (Exact Same NAP + Website URL)**:
   - **2GIS** (`2gis.ru`)
   - **VK (ВКонтакте)** — create/maintain a public group (`vk.com/mashkettattoo` or similar) linking directly to `https://mashkettattoo.ru/`
   - **Zoon.ru**, **Profi.ru**, **Yell.ru**, **iNKPPL.com**, **Avito Услуги**
4. **Portfolio Depth**:
   - Currently `src/data/works.ts` has only **4 tattoos**. Expanding to **15–25+ works** (including **healed / зажившие** photos!) across all 4 styles gives both Google Images and human clients massive confidence.

---

## 7. Prioritized Implementation Checklist & Progress Log

### Phase 1 — Quick Wins & Technical Foundation ✅ (Completed Locally — Ready to Push & Deploy)

| Category | Before (Live) | After (Local Preview) |
| :--- | :---: | :---: |
| **JavaScript / SSR** | 77 | **100** (0 failures) |
| **Accessibility** | 94 | **100** (36 passed, 0 issues) |
| **Performance** | 90 | **94** (0 failures) |
| **Images** | — | **93** (100% WebP, 0 failures) |
| **Structured Data** | 77 | **92** (0 failures) |
| **Social / OG** | 19 | **88** (0 failures) |
| **Core SEO** | 84 | **94** (100 on live HTTPS) |
| **Technical** | 94 | **99** |
| **AI / GEO** | 45 | **69** |
| **Uncapped Score** | 86 | **90+** (higher once live on HTTPS) |

> **Note on thin-content cap (49):** Homepage still triggers SEOmator's `thin-content` ceiling because `/` preserves the minimal-text design (~11 words of `<p>` prose). **Phase 2** resolves this by adding dedicated content pages (`/prices/`, `/care/`, `/about/`, `/styles/*`) + slightly richer editorial copy.

- [x] Add `public/CNAME` (`mashkettattoo.ru`)
- [x] Add `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`
- [x] Update `index.html` with optimized `<title>`, `<meta description>`, `<link rel="canonical">`, Open Graph + Twitter tags, `og-cover.jpg`, and `TattooParlor` + `WebSite` JSON-LD
- [x] Implement build-time **HTML pre-rendering (SSG)** (`scripts/prerender.mjs` + `src/entry-server.tsx`)
- [x] Convert `src/assets/flora/*.png` & `mood/*.jpg` to WebP and optimize all 9 tattoos (`work-01`..`work-09`)
- [x] Fix `perf-unused-js` (`LazyMotion` + code-splitting) and `axe` issues (`nested-interactive`, contrast)
- [ ] **Manual:** Commit & push Phase 1 changes to `main` (triggers GitHub Pages deploy)
- [ ] **Manual:** Check **Enforce HTTPS** in GitHub Settings → Pages
- [ ] Re-run `seomator audit https://mashkettattoo.ru --cwv` against live HTTPS to verify

### Phase 2 — Multi-Page Architecture, Content, Analytics & Legal (Next Implementation Session)
- [ ] Add client+SSG routing for `/`, `/works/`, `/styles/botanika/`, `/styles/ornament/`, `/styles/grafika/`, `/styles/gravyura/`, `/prices/`, `/care/`, `/about/`, `/privacy/`, `/terms/`
- [ ] Build `/prices/` using Masha's real price brackets (`до 5 см: 4–5k ₽`, `5–10 см: 6–8k ₽`, `10–15 см: 9–11k ₽`, `15+ см: индивидуально`) + disclaimer, and sync `sizeOptions` in `src/config/siteConfig.ts`
- [ ] Add subtle editorial prose on `/` (30–60 words of `<p>` copy fitting `DESIGN_BRIEF.md`) + internal links to `/prices/`, `/care/`, `/about/`, `/styles/*` to lift the `thin-content` cap on `/` too!
- [ ] Add **Yandex Metrika** (with goal tracking on Telegram/Instagram/copy buttons) + **152-ФЗ Cookie banner**
- [ ] Register & verify `https://mashkettattoo.ru/` in **Google Search Console** and **Яндекс Вебмастер** (bind region = Санкт-Петербург)
- [ ] Optionally move deployment/DNS to **Cloudflare Pages** (free) for Brotli, security headers, 301 `www` redirect, and faster TTFB

### Phase 3 — Local SEO & Growth (Ongoing, Non-Code)
- [ ] Create & verify **Google Business Profile** + **Яндекс Бизнес** + **2GIS** + **VK** + **Zoon/Profi/iNKPPL**
- [ ] Collect 30–50+ client reviews with photos and natural keywords (*тату*, *СПб*, *ботаника/графика*)
- [ ] Add new works & healed (зажившие) photos to `src/data/works.ts` as Masha completes new tattoos
- [ ] Run `seomator compare mashkettattoo.ru` after each deploy to prevent regressions


---

## 8. Competitor Deep-Dive & Top 3–5 Attack Plan (2026-12-03)

> **Milestone achieved:** Branded queries (`тату маша`, `тату маша спб`, `тату машкет`) already reached **Top 3** within 24 hours of deploying the 11-page SSG site.

### Live Competitor Technical Benchmark

| Site | Ranks For | Words | Links | Images | JSON-LD Schema | Key Weakness |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **`mashkettattoo.ru` (Us)** | Branded Top 3 | 375 (`/`) · 805 (`/styles/botanika/`) | 37–39 | 41 | `TattooParlor`, `PostalAddress`, `FAQPage`, `BreadcrumbList`, `Person` | Brand-new domain (0 backlinks, 0 external reviews, no `/styles/gotika/`, no metro landing page) |
| **`prime-tattoo.ru`** | **`тату достоевская`** Top 3 | 465 | 75 | 34 | **None** | Weak `<h1>` ("Добро пожаловать"), zero schema — wins mainly because `<title>` explicitly lists **Достоевская, Владимирская, Звенигородская** + directory links |
| **`syndrome.tattoo`** | **`тату лиговский`** | **7** | 0 | 0 | **None** | Pure empty CSR SPA — ranks on Maps/address (`Лиговский пр., 65`) + reviews only |
| **`tattooroy.ru`** | `тату лиговский`, `тату спб` | 676 | 112 | 17 | **None** | Strong Maps + 24/7 positioning + backlinks |
| **`barakatattoo.ru`** | **`тату спб`** Top 3 | 1,337 | 145 | 48 | **None** | Domain age (since 2009), hundreds of reviews, FAQ on homepage, medical license |
| **`artofpain.ru`** | **`тату спб`**, **`тату ботаника спб`** Top 3 | 3,545 | 190 | 111 | `Organization`, `ImageObject` | Massive content hub (sketches, styles, artists, blog) + huge VK/Maps footprint |
| **`broskiytattoo.ru`** | **`тату готика`** *(even in SPb SERPs!)* | 1,896 | 91 | 38 | `TattooParlor`, `GeoCoordinates`, `OpeningHours` | **Located in Moscow, not SPb** — proves a massive open gap for `тату готика спб`! |

### Query-by-Query Path to Top 3–5

1. **`тату готика спб` / `готические тату спб` / `тёмная графика спб` (Easiest #1 Open Gap!)**
   - Almost no dedicated SPb studio page ranks here (even a Moscow studio shows up!).
   - **Action:** Add **`/styles/gotika/`** (`<title>Тату готика в СПб — Маша | Готическая графика, шипы и гравюра</title>`, 700–900 words, FAQ, cross-links to `ornament` & `gravyura`, add to `sitemap.xml` & nav/footer).
2. **`тату достоевская` / `тату владимирская` / `тату лиговский` / `тату центр спб` (Very Beatable!)**
   - `prime-tattoo.ru` and `syndrome.tattoo` are technically weak.
   - **Action:**
     - Create a dedicated local landing page **`/studio-dostoevskaya/`** (or optimize `/about/` + `/contacts/`) targeting **«Тату у м. Достоевская, Владимирская и Лиговский проспект»** with walking times (*3 мин от м. Достоевская, 5 мин от м. Владимирская, 8 мин от м. Лиговский проспект*), address (`ул. Достоевского, 40-44Б`), exact `GeoCoordinates` (`latitude`, `longitude`) in `TattooParlor` JSON-LD, embedded map link, and local FAQ.
     - Mention `м. Достоевская / Владимирская / Лиговский проспект` naturally in the homepage footer/location ledger too.
3. **`тату ботаника спб` / `тату цветы спб` / `тату шипы спб` (Already Well-Positioned!)**
   - `/styles/botanika/` already has **805 words** + full `FAQPage` + `TattooParlor` schema—stronger technically than Garden Tattoo (VK-only) and Mayak.
   - **Action:** Build **5–10 external links** pointing specifically to `/styles/botanika/` (Pinterest pins, VK album posts, iNKPPL, Telegram) + add more botanical/healed photos as Masha completes them.
4. **`тату спб` (High-Competition Head Term — 6–12 Month Play)**
   - Top 5 sites (`artofpain.ru`, `barakatattoo.ru`, `tattooroy.ru`) win via **homepage depth (1,300–3,500 words)**, **Maps 3-Pack reviews (100+)**, **10+ years domain age**, and **hundreds of local backlinks**.
   - **Action:**
     - Add a concise **FAQ + Pricing summary + Metro/Location block** on `/` (bringing `/` from 375 → ~700–900 words without cluttering the hero).
     - Build **30–50+ reviews** on Google Maps & Yandex Maps mentioning *«тату СПб»*, *«Достоевская»*, *«ботаника»*, *«готика»*.
     - Add **20+ local citations/backlinks** (VK, iNKPPL, 2GIS, Zoon, Profi.ru, Yell, Яндекс Услуги, Avito, Pinterest).
     - Expand with **high-intent placement/topic pages** later: `тату на бедре спб`, `тату на предплечье спб`, `тату для девушек спб`, `тату минимализм спб`.


---

## 9. Deep Competitor Analysis: Non-Geo Queries & Adjacent Metros (2026-12-04)

> **Live Milestones (Day 2 after deploy):**
> - **`тату достоевская`** → **#1** on Google (iPhone, Brave Incognito, Chrome)
> - **`тату маша` / `тату машкет`** → **#1**
> - **`тату спб готика`** → **#2** (within 14 hours of launching `/styles/gotika/`!)
> - **`тату спб гравюр`** → **#7**
> - *(Note: Orion Incognito strips local SPb geolocation/IP context, showing generic all-Russia SERPs instead of SPb results.)*

### Competitor Sitemap & Content Scale Audit

| Competitor | Total Indexed URLs | Core Content Architecture | Why They Rank Without `спб` |
| :--- | :---: | :--- | :--- |
| **`artofpain.ru`** | **7,716** | `/gallery` (6,677), `/vidy-tatuirovok` (350), `/eskizy` (256), `/stati` (199), `/stili-tatuirovok` (122), `/mesta` (80), `/ceny` (2) | Massive topical authority: e.g., `/vidy-tatuirovok/cvety` has **2,689 words, 106 images, 203 links**, combining gallery + sketches + symbolism + SPb booking; `/ceny` has **2,805 words, 87 images**. |
| **`tattoo-firmika.ru`** | **328** | Programmatic aggregator: `/p_a2_nav_metro`, `/p_a2_nav_districts`, `/p_a2_nav_prices`, `/p_page_main_articles` | Pure directory capturing every SPb metro, district, and price query via aggregated studio listings. |
| **`tattooroy.ru`** | **153** | `/blog` (82 articles incl. `/blog/stili-tatu/stil-tatuirovki-gravyura`), `/services` (40), `/master` (12) | Topical blog cluster (82 symbol/style guides) + physical address on Лиговский пр., 74 + strong backlinks & reviews. |
| **`tattoo-spb.ru`** | **48** | `/services/price` (628 words, 13 imgs), `/faq/153-tattooprice` (328 words), `/aboutus/tattoocabinet` | Exact-match `<title>` & `<h1>` (`Тату цены`) + shows **real tattoo photos paired with session duration & price**. |
| **`broskiytattoo.ru`** | Multi-page + store | Strong `TattooParlor` + `GeoCoordinates` schema, dark blackwork/gothic niche, 1,896 words on `/` | Strong niche authority in dark graphics/gothic + clean technical SEO (even though located in Moscow). |
| **`mashkettattoo.ru` (Us)** | **13** | 5 styles, works, prices, care, about, contacts, privacy, terms | Technically cleaner than most competitors, **already winning local SPb queries**, but needs a **topical guide/motif cluster + photo-with-price examples + external backlinks** to break into non-geo queries. |

### Action Plan for Target Queries

#### 1. Non-Geo Style & Motif Queries (`тату цветы`, `тату готика`, `тату ботаника`, `тату гравюра`)
- **Why we disappear without `спб`:** Non-geo queries trigger **informational + gallery + symbolism** intent across all of Russia (where `artofpain.ru` has 2,600-word guides and 100+ photos).
- **On-site fixes:**
  1. **Add `/styles/cvety/` (`Тату цветы — фото, эскизы, значения и цены | СПб`)**: Dedicated page for floral/flower tattoos (lilies, roses, ferns, wild herbs) pairing Masha's botanical works with flower meanings, placement tips, and pricing.
  2. **Put pure non-geo keyword FIRST in `<title>`** on style pages (e.g., `Тату гравюра — фото, особенности стиля и цены в СПб | Маша`), and add a compact **«Особенности и символизм стиля»** section to `/styles/gotika/`, `/styles/botanika/`, `/styles/gravyura/`.
  3. **Add 4 placement pages** matching Masha's real works: `/mesta/na-bedre/`, `/mesta/na-pleche/`, `/mesta/na-ruke/`, `/mesta/na-shee/` (captures `тату на бедре`, `тату на плече`, `тату на шее`).

#### 2. Generic High-Intent & Informational Queries (`тату цена/цены`, `тату как сделать`, etc.)
- **Upgrade `/prices/` for `тату цена` / `тату цены`:**
  - Put `Тату цены — сколько стоит сделать татуировку в СПб` in `<title>` and add an `<h2>` section **«Примеры работ и примерная стоимость»** showing Masha's real 9 tattoos with their size & approximate price range (proven winning pattern from `tattoo-spb.ru/services/price`!).
- **Add a high-intent `/guides/` (blog/knowledge) cluster (5–6 evergreen Russian guides, 1,000–1,500 words each):**
  1. **`/guides/kak-sdelat-tatu/`** — *Как сделать тату: пошаговый гид для первого раза* (`тату как сделать`, `первая татуировка`)
  2. **`/guides/bolno-li-delat-tatu/`** — *Больно ли делать тату: карта боли по частям тела* (`больно ли делать тату`)
  3. **`/guides/zazhivlenie-tatu-po-dnyam/`** — *Заживление тату по дням: уход, плёнка и ошибки* (`заживление тату по дням`, `уход за тату`)
  4. **`/guides/znachenie-tatu-cvetov/`** — *Значение тату цветов и ботаники: лилии, розы, шипы, папоротник* (`значение тату цветы`, `тату лилия значение`)
  5. **`/guides/skolko-stoit-tatu/`** — *От чего зависит цена татуировки: размер, детализация и сеансы* (`сколько стоит тату`, `почему тату столько стоит`)

#### 3. Adjacent Subway Stations (`тату лиговский`, `тату владимирская`)
- We already hit **#1 for `тату достоевская`**!
- **Why `лиговский` and `владимирская` lag:** `tattooroy.ru` and `syndrome.tattoo` have physical addresses on Лиговский пр., while `/contacts/` leads with `Достоевская`.
- **Action:**
  - Add dedicated `<h2>` walking-route blocks on `/contacts/`: **«Тату у м. Владимирская (5 минут пешком)»** and **«Тату рядом с м. Лиговский проспект (7–8 минут пешком)»** with exact landmarks, street directions, and FAQ answers.
  - Mention all 3 stations (`Достоевская`, `Владимирская`, `Лиговский проспект`) in your **Яндекс Карты, 2GIS, Google Business Profile, VK, and Zoon** descriptions.

#### 4. Off-Page Authority (Required to Beat 10-Year-Old Domains on Non-Geo Queries)
- Register free profiles linking to `https://mashkettattoo.ru/` on: **Яндекс Карты**, **2GIS**, **Google Business Profile**, **VK group**, **iNKPPL.com**, **Zoon.ru**, **Profi.ru**, **Яндекс Услуги**, **Avito Услуги**, and **Pinterest** (pin every tattoo with Russian keywords linking back to `/styles/*`).

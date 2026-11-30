# Masha Tattoo Website — Complete Design & Product Brief

> **Purpose of this document:** A self-contained handoff brief for starting a fresh design/build session from scratch. It captures the artist's aesthetic DNA, all client answers, exact asset locations, what works, what failed, and strict anti-slop rules.

---

## 1. Project Overview & Goals

- **What this site is:** Personal portfolio and booking site for an independent tattoo artist (**Masha**).
- **Primary audience:** Mobile-first visitors (~75%+ coming straight from Instagram / Telegram bio links) and desktop visitors deciding in 5–10 seconds whether the artist's visual world, style, and hand match what they want on their skin.
- **What visitors actually care about (CRITICAL):**
  1. **The artist's vibe & taste** (felt immediately through atmosphere, composition, and small visual details).
  2. **The tattoos themselves & her style** (crisp, un-filtered, true-to-life photos of her work).
  3. **Effortless booking** (one-tap Telegram / Instagram + optional quick message template pasted straight into chat).
- **Language:** **Russian only** (`lang="ru"`). No `EN / RU` switcher anywhere.
- **Devices:** Must feel native, fast, and deliberate on **both Mobile (`390px`) and Desktop (`1440px+`)**.

### Hard Constraints (Non-Negotiable)
1. **NEVER mention or imply that she started tattooing recently** or has a small portfolio. No "beginning artist", "building portfolio", "first works", or total work counts. The tone is calm, mature, and quietly confident.
2. **Portfolio size & growth:** Currently **4 tattoo works**, expanding by **3–4 more works** very soon (total 7–8+).
   - Frame as **"Избранные работы"** (a curated exhibition/archive), never an empty grid.
   - Must stay visually balanced with **zero awkward orphan cards** at any count from 4 to 12+.
   - Adding new works must take ~30 seconds via a single typed data file (e.g., `src/data/works.ts`).
3. **Minimal text (CRITICAL USER FEEDBACK):**
   - **Cut unnecessary text ruthlessly.** Nobody reads long paragraphs, manifestos, multi-step essays, or bloated FAQs on a tattoo site.
   - Let the **vibe, tattoo photos, botanicals, and small moodboard details** carry 90% of the experience.
   - Every piece of copy must earn its place: short titles, crisp micro-labels, ultra-brief practical notes only where genuinely needed (e.g., placement/style tag, short prep/care essentials, booking controls).

---

## 2. Aesthetic DNA & Moodboard

- **Core vibe:** *Pressed herbarium meets candlelit forest attic meets hand-stamped zine.* Quiet, melancholic Eastern European nostalgia, **"noticing little things"**, tender organic gothic — never loud, never cliché-goth (no skulls, no neon, no heavy metal tropes).
- **Signature combination:** **Green + brown** (she loves green-and-brown combos), toned-down earthy colors, subtle lace/tulle delicacy, wet moss and bark, dried burgundy florals, and her hand-carved black linocut fish logo.
- **Tattoo style range (from her actual works):** Do not box her into "florals only." Her real works span **botanical blackwork (thorny lilies)**, **organic thorny ornament / cyber-sigilism**, **dark graphic / manga-esque blackwork**, and **engraved illustrative / lettering**.

### User's Confirmed Design Answers
| Dimension | Confirmed Direction |
| :--- | :--- |
| **Atmosphere & Light/Dark** | **Deep candlelit forest dark & warm wood** — intimate, muted, cozy twilight (`#131B16` + `#231B16`). |
| **Outlines, Borders & Framing** | **Subtle gothic & botanical engraving** — double thin hairlines, delicate engraved corner ornaments, quiet hint of lace divider between sections. |
| **Corner Geometry** | **1–2 rare arched/gothic accents** (e.g., soft arch framing on small moodboard vignettes), while tattoo cards, inputs, and buttons stay **crisp and structured (`0–2px`)**. |
| **Accent Colors** | **Warm antique brass (`#B59563`) + rare touch of dried burgundy (`#6E2C36`)** over the green & brown base. |
| **Flora Intensity** | **Calm margin framing** — real botanical cutouts gently frame section edges and **never** compete with tattoo photos or block text. |
| **"Noticing Little Things" Details** | 1) **Small atmospheric moodboard snippets** (dried roses in bottles, mossy bark texture, delicate lace) woven quietly between blocks.<br>2) **Gentle botanical sway on scroll + faint floating forest dust motes** (60fps, disabled on `prefers-reduced-motion`).<br>3) **Full-screen tattoo lightbox** (zoom, mobile swipe, keyboard `Esc`/arrows).<br>4) **Linocut fish logo** as her personal ink-stamp mark. |
| **Booking UX** | **Direct Telegram & Instagram buttons first + compact optional booking message builder** that copies/pastes a ready-to-send text template directly into chat. |
| **Language** | **Russian only** (no language toggle). |

---

## 3. Color Palette & Typography Direction

### Color Tokens (Green + Brown Core)
- **Deep Forest Pine (Primary Canvas):** `#131B16`
- **Forest Moss Card (Elevated Surface):** `#1A241E`
- **Warm Espresso Bark (Alternating Sections):** `#231B16`
- **Elevated Bark (Hover/Secondary Surface):** `#2D231C`
- **Borders:** Moss hairline `#2E3D33` | Bark hairline `#45362B`
- **Primary Text (Warm Bone / Parchment, never harsh `#FFF`):** `#E8E0D2`
- **Secondary Text:** `#B2A99A`
- **Muted / Sage Metadata:** `#7E8E7B`
- **Accents:**
  - Muted Moss: `#5B6E4E` (hover `#7A9165`)
  - Antique Brass (key hairlines, active selection rings/checks): `#B59563`
  - Dried Burgundy (rare floral/rose touch): `#6E2C36` / soft `#96525C`

### Typography (Full Cyrillic Support — NO Cliché AI Font Trios)
- **Hard Rule:** Do **NOT** default to the overused 3-font AI-slop stack (`Cormorant Garamond` + `Manrope` + `IBM Plex Mono`), and **do NOT use `IBM Plex Mono` (or any monospace font) as decorative UI eyebrows/labels** — that is an instant AI-generated site giveaway.
- **Keep it to 2 bespoke, characterful fonts** (or 1 expressive display serif + 1 quiet, grounded Cyrillic sans) that actually fit Eastern European botanical/gothic printmaking and have strong native Cyrillic letterforms:
  - **Display candidates to explore (Cyrillic-supported, beyond the usual AI defaults):**
    - *Engraved / subtle gothic-editorial serifs:* **Viaoda Libre**, **Oranienbaum**, **Forum**, **Alice**, **Yeseva One**, **Bona Nova**, **Spectral**, or self-hosted open-license Cyrillic editorial/gothic display fonts (e.g., *Mak*, *Literata*, *Old Standard TT*, *Cormorant Infant* only if truly justified — better to pick something fresher).
  - **UI / Body candidates (quiet, legible, non-generic Cyrillic):**
    - **Golos Text**, **Onest**, **Wix Madefor Text**, **Commissioner**, or **PT Root UI** (avoid `Inter`, `Roboto`, `Manrope`, `Open Sans`).
  - **Micro-labels:** Use the **same UI sans or serif** in quiet small caps / restrained tracking — **no third monospace font**.
  - **No decorative italics** (keep headings and UI upright unless genuinely purposeful).

---

## 4. What the User Likes vs. Dislikes (Anti-Slop Rules)

### Strictly AVOID (Hard Rejects)
1. **Walls of text / filler copy:** No long "About / Manifesto" paragraphs, no wordy 3-step process essays, no verbose 5-question FAQ blocks if they feel heavy. Keep text ultra-minimal and visual-first.
2. **AI-slop micro-patterns & cliché fonts (per `uizze.com` & user feedback):**
   - **Zero cliché AI font trios:** Never default to `IBM Plex Mono` (especially for uppercase micro-labels/eyebrows), `JetBrains Mono`, `Space Mono`, `Inter`, `Roboto`, or the predictable 3-font `Serif + Sans + Mono` AI template. Use a fresh, intentional 2-font Cyrillic pairing instead.
   - **Zero splitting middots (`·`)** (e.g., no `ЗАПИСЬ ОТКРЫТА · ДЕКАБРЬ · СПБ`).
   - **Zero mechanical slashes (`/`)** (e.g., no `EN / RU`, no `01 / 04`, no `Идея / настроение`).
   - **Zero unneeded italics** (keep headings and subheads upright).
   - **Zero unnecessary em-dashes (`—`)** in UI copy.
   - **Zero SaaS status pills with colored/pulsing dots** (e.g., no `[ ● BOOKS OPEN ]` pill boxes).
   - **Zero redundant "scroll down ↓" cues** below hero buttons.
3. **Bad mobile form patterns (observed & rejected in v1):**
   - No boxy card-in-card monotony where inputs, chips, and containers all share the same flat border/fill.
   - **No awkward `2 + 1` orphan chip wrapping** on mobile (e.g., 2 buttons on row 1 and 1 lonely button hanging on row 2 in Russian).
   - No `<16px` input font sizes (triggers iOS Safari auto-zoom).
   - No truncated placeholders at `390px`.
   - No giant always-open "Message draft" box pushing the primary Telegram CTA off-screen.
4. **Performance & gimmickry:**
   - **No Three.js / WebGL** unless genuinely necessary. Real botanical PNG cutouts + GPU-composited `transform`/`opacity` + one tiny `<80`-line 2D canvas for faint dust motes + static SVG `feTurbulence` grain overlay gives much better craft at 60fps on mobile.
   - **Never put heavy dark/color filters over tattoo photos** — ink and skin tones must stay honest and accurate.

### Explicitly LIKED (Keep & Elevate)
1. **Direct Telegram & Instagram buttons + compact booking message builder** with pre-filled text templates pasted directly into chat.
2. **Proven mobile form craft** (from Adam Silver *Form Design Patterns*, Baymard Institute, Refactoring UI, Emil Kowalski `emil-design-eng`, Paul Bakaus `impeccable`):
   - **3-step dark surface elevation:** espresso desk → elevated brass-topped stationery card → recessed deep-forest inputs (`bg-forest-deep/90`).
   - **Format (`Формат`)**: Semantic `<fieldset>`, full-width `48px` stacked tactile radio rows on mobile (3-up on desktop) with unified brass checkmark circles (`active:scale-[0.985]`). Zero orphan wraps.
   - **Approx. Size (`Примерный размер`)**: Single-row 3-column segmented grid (`Небольшой / 5–9 см`, `Средний / 10–18 см`, `Крупный / 18+ см`) fitting cleanly on 1 row at `390px`.
   - **Inputs**: `16px` font-size, `48px+` height, short non-truncating Russian placeholders.
   - **Draft preview**: Compact 1-line collapsible disclosure (`Черновик  2 из 5  Показать / Скрыть`), collapsed by default so the high-contrast bone-parchment primary Telegram CTA (`Скопировать и открыть Telegram`) and secondary copy button are immediately reachable.
3. **Feathered botanical PNG edges**: Any botanical PNG that has a flat crop edge (like `thorny_branch.png`) must use a soft CSS `mask-image` feather so it melts organically into the dark forest canvas instead of showing a hard rectangular edge.

---

## 5. Suggested Minimal-Text Site Architecture (for the New Design)

Design the page so a visitor gets the **entire vibe + works + booking** without scrolling through walls of text:

1. **Minimal Sticky Header**: Linocut fish logo + artist name on the left; 2–3 short anchors (`Работы`, `Запись`, optional `Уход`) on desktop; compact `Запись` button + clean menu trigger on mobile.
2. **Atmospheric Visual Hero**: Deep forest canvas, linocut fish mark, quiet botanical margin framing, **short 1-line headline** (no essay subtitle), and direct buttons (`Работы` + `Записаться`). Fits cleanly above the fold on `390×844` mobile.
3. **Selected Works (`Избранные работы`) — The Star of the Page**:
   - Large, breathing, true-color tattoo plates framed with subtle double-hairline / engraved corner details.
   - Minimal metadata only (e.g., index + placement/style, no paragraphs).
   - Auto-balancing layout for 4–12+ works (zero orphans).
   - Tap/click opens **Specimen Lightbox** (high-res zoom, mobile swipe, `Esc` / arrow keys).
4. **Quiet Visual Interlude ("Noticing Little Things")**:
   - Instead of a wordy "About & Process" essay, use **1–2 ultra-short lines** paired with **1–2 small arched atmospheric vignettes** from her real moodboard (dried roses in bottles, mossy bark, lace) and a delicate lace/engraved divider.
5. **Compact Practical Info (Optional / Ultra-Brief)**:
   - If kept, make Preparation & Care a super-tight collapsed drawer/accordion (3–4 short bullets max, zero fluff) so it never bloats the page.
6. **Booking Section (`Запись`)**:
   - Immediate direct **Telegram** & **Instagram** buttons (with pre-filled chat greeting).
   - Compact optional **Message Builder** (Format, Size, Placement, Timing, Idea → collapsible 1-line draft preview → Copy & Open Telegram / Copy text), styled with double thin engraved borders and mobile-native touch ergonomics.
7. **Quiet Footer Colophon**: Linocut fish stamp, city/private studio note, social links.

---

## 6. Workspace & Asset Inventory

Workspace root: `/Users/sexyboy/Desktop/masha_tattoo_site`

### Original Backup Assets
- **Original 4 tattoo photos (untouched backup):** `/Users/sexyboy/Desktop/masha_tattoo_site/tattoos/`
  1. `2026-11-28 18.10.40.jpg` — Dark botanical lilies + thorny cyber-sigilism on thigh (`3:4`).
  2. `Screenshot 2026-11-28 at 18.12.04.png` — Organic thorny blackwork/cyber-sigilism on shoulder/upper arm (`3:4`).
  3. `2026-11-28 18.10.49.jpg` — Dark manga/Junji-Ito-style screaming faces inside braided-hair heart (`3:4`).
  4. `2026-11-28 18.12.37.jpg` — Engraved vintage revolver + ornate `"5T01"` lettering on upper arm (`3:4`).
- **Optimized tattoo photos (already processed):** `src/assets/tattoos/`

### Processed Linocut Fish Logo (Luminance-to-Alpha, Dry-Brush Grain Preserved)
- `src/assets/logo-fish-bone.png` — Bone `#E8E0D2` transparent PNG for dark forest/espresso backgrounds.
- `src/assets/logo-fish-forest.png` — Deep forest `#1A241E` transparent PNG for light surfaces.
- `public/favicon.png` — Browser favicon.
- Original uploaded logo source: `/Users/sexyboy/.gemini/antigravity/brain/004d5447-875c-47c5-a07b-3a7589ec5079/.user_uploaded/media_1795878623386_9e4aede5.png`

### Botanical Cutout PNGs (All Transparent RGBA)
- **Tier 1 (Active, best palette fit — in `src/assets/flora/`):**
  - `thorny_branch.png` — Wet mossy thorny stems (signature hero/accent frame; use soft CSS edge mask).
  - `autumn_ivy_branch.png` — Russet-brown & olive vintage ivy (anchors green+brown combo).
  - `purple_parrot_tulips.png` — Deep burgundy-plum drooping petals (echoes dried roses/chrysanthemums).
  - `flowering_green_vine.png` — Dark green vine arching from right edge.
  - `green_leafy_vine.png` — Muted olive sprig.
  - `trailing_heartleaf_vine.png` — Wispy olive-brown tendril.
  - `white_irises.png` — Moody chiaroscuro bone-white irises on dark stems.
- **Tier 2 & 3 (Archived in `src/assets/flora/unused/`):**
  - Tier 2 (usable sparingly if desaturated): `small_leaf_trailing_vine.png`, `heartleaf_vine.png`, `purple_irises.png`.
  - Tier 3 (skip — clash with earthy gothic mood): `pink_double_tulips.png`, `strawberry_vine.png`, `white_lilies.png`.

### User-Uploaded Moodboard Photos (for Small Atmospheric Snippets)
Stored in `/Users/sexyboy/.gemini/antigravity/brain/004d5447-875c-47c5-a07b-3a7589ec5079/.user_uploaded/`:
- `media_1795877704891_e0add3d8.jpg` — **Best for arched vignette:** dried burgundy roses in dark bottles against a pine-green wall with warm fairy lights and carved espresso wood.
- `media_1795877651152_5c2e8f60.jpg` — **Best for moss texture crop:** mossy tree bark + thorny blackwork collage (crop cleanly to the mossy bark strip only).
- `media_1795877544840_2b529e66.jpg` — Linocut fish spiral print + delicate white floral lace frame.
- `media_1795877550352_703e7731.jpg` — Deep burgundy chrysanthemums with candle in bottle (crop florals/candle only if used; exclude tabletop clutter).
- `media_1795877565538_ec72cc5f.jpg` — Lace, pearls, dried chrysanthemums, soft gothic portrait collage.
- `media_1795877575695_f35cc73f.jpg` — Overcast wet birch trees and iron fence (melancholic Eastern European mood).
- `media_1795877680254_ebe5465d.jpg` — Dark botanical foliage & shell against dusk sky.
- `media_1795877689878_8c31b00a.jpg` — Espresso brown cardigan, dark floral dress, lace tights in grass (color palette reference).

---

## 7. Installed Global Skills Available for the Next Session

The following design/UI skills are already installed globally in `/Users/sexyboy/.gemini/config/skills/` and should be activated in the next session before designing or coding:
- **`impeccable`** — Frontend design craft, hierarchy, typography, anti-slop discipline.
- **`taste-skill`** (`design-taste-frontend`) — Anti-slop editorial frontend direction and browser finish gate.
- **`emil-design-eng`** — Tactile micro-interactions, press states, popover/modal polish.
- **`animate`** & **`choreograph`** — Purposeful, restrained motion and scroll choreography.
- **`mobile-native`** — Real phone ergonomics (16px inputs, tap highlights, safe areas, `100dvh`, touch targets).
- **`break-ui`** — Stress-testing edge cases (Russian copy length, narrow `390px` screens).

---

## 8. Configurable Artist Placeholders (Swap Before Launch)
Keep all personal studio details in a single config file (`src/config/siteConfig.ts`) so the user can fill them in once:
- Artist / brand name (placeholder: `Masha Ink`)
- City & studio note (placeholder: `Санкт-Петербург, приватная студия по записи`)
- Telegram handle & pre-filled URL (`https://t.me/...`)
- Instagram handle & URL (`https://instagram.com/...`)

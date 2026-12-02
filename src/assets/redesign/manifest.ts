import colophonBotanicalSealSvg from './colophon-botanical-seal.svg';
import engravingBelladonna1790 from './engraving-belladonna-1790.webp';
import engravingFernBradbury from './engraving-fern-bradbury.webp';
import engravingRoseRedoute from './engraving-rose-redoute.webp';
import floraDriedRoseTulips from './flora-dried-rose-tulips.webp';
import floraHeartleafVine from './flora-heartleaf-vine.webp';
import floraTrailingVineArch from './flora-trailing-vine-arch.webp';
import floraWhiteLilies from './flora-white-lilies.webp';
import floraWildStrawberryVine from './flora-wild-strawberry-vine.webp';
import gothicArchFiligreeSvg from './gothic-arch-filigree.svg';
import laceMetBobbinTrim from './lace-met-bobbin-trim.webp';
import laceMetGrospoint from './lace-met-grospoint.webp';
import laceVictorianStripSvg from './lace-victorian-strip.svg';
import moodLaceChrysanthemums from './mood-lace-chrysanthemums.webp';
import moodLinocutLace from './mood-linocut-lace.webp';
import moodPetersburgBirches from './mood-petersburg-birches.webp';
import plateHaeckelFilicinae from './plate-haeckel-filicinae.webp';
import plateLilyRedoute from './plate-lily-redoute.webp';
import platePiranesiGothicArch from './plate-piranesi-gothic-arch.webp';
import plateThistleNordic from './plate-thistle-nordic.webp';

export type RedesignAssetUse =
  | 'hero-plane'
  | 'lace-trim'
  | 'engraving-plate'
  | 'mood-photo'
  | 'gothic-frame';

export type RedesignAssetFormat = 'webp' | 'svg';

export interface RedesignAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  format: RedesignAssetFormat;
  transparent: boolean;
  use: RedesignAssetUse;
  alt: string;
  provenance: string;
  license: string;
}

export const REDESIGN_ASSETS = {
  // --- Transparent Botanical Cutouts & Copperplate Engravings for Three.js Planes / Dark Surfaces ---
  belladonnaEngraving: {
    id: 'belladonnaEngraving',
    src: engravingBelladonna1790,
    width: 591,
    height: 780,
    aspectRatio: 591 / 780,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Ботаническая гравюра белладонны XVIII века',
    provenance:
      'William Woodville, Medical Botany (1790), Atropa Belladonna — Wikimedia Commons (File:Atropa Belladonna-Medical Botany 1790-0001 0022.png), inverted to luminous bone ink RGBA',
    license: 'Public Domain',
  },
  fernBradburyCutout: {
    id: 'fernBradburyCutout',
    src: engravingFernBradbury,
    width: 499,
    height: 780,
    aspectRatio: 499 / 780,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Ботанический отпечаток папоротника-орляка XIX века',
    provenance:
      'Henry Bradbury & Thomas Moore, The Ferns of Great Britain and Ireland (1857), Pteridium aquilinum — Wikimedia Commons (File:Pteridium aquilinum Moore44.png)',
    license: 'Public Domain',
  },
  roseRedouteCutout: {
    id: 'roseRedouteCutout',
    src: engravingRoseRedoute,
    width: 754,
    height: 960,
    aspectRatio: 754 / 960,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Гравюра садовой розы с шипами и бутонами',
    provenance:
      'Pierre-Joseph Redouté, Les Roses (1817–1824), Rosa gallica regalis — Wikimedia Commons (File:Redoute - Rosa gallica regalis.jpg)',
    license: 'Public Domain',
  },
  heartleafVine: {
    id: 'heartleafVine',
    src: floraHeartleafVine,
    width: 408,
    height: 612,
    aspectRatio: 408 / 612,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Вьющаяся ботаническая лоза с сердцевидными листьями',
    provenance: 'Curated local studio flora archive (src/assets/flora/unused/heartleaf_vine.png)',
    license: 'Client studio asset',
  },
  trailingVineArch: {
    id: 'trailingVineArch',
    src: floraTrailingVineArch,
    width: 408,
    height: 612,
    aspectRatio: 408 / 612,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Тонкий стебель вьющегося растения для обрамления арки',
    provenance:
      'Curated local studio flora archive (src/assets/flora/unused/small_leaf_trailing_vine.png)',
    license: 'Client studio asset',
  },
  whiteLiliesCutout: {
    id: 'whiteLiliesCutout',
    src: floraWhiteLilies,
    width: 353,
    height: 707,
    aspectRatio: 353 / 707,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Ветвь белых лилий с нераскрывшимися бутонами',
    provenance: 'Curated local studio flora archive (src/assets/flora/unused/white_lilies.png)',
    license: 'Client studio asset',
  },
  wildStrawberryVine: {
    id: 'wildStrawberryVine',
    src: floraWildStrawberryVine,
    width: 383,
    height: 651,
    aspectRatio: 383 / 651,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Лоза дикой земляники с усиками и тёмно-бордовыми ягодами',
    provenance: 'Curated local studio flora archive (src/assets/flora/unused/strawberry_vine.png)',
    license: 'Client studio asset',
  },
  driedRoseTulips: {
    id: 'driedRoseTulips',
    src: floraDriedRoseTulips,
    width: 461,
    height: 541,
    aspectRatio: 461 / 541,
    format: 'webp',
    transparent: true,
    use: 'hero-plane',
    alt: 'Пышные махровые тюльпаны оттенка сухой розы',
    provenance: 'Curated local studio flora archive (src/assets/flora/unused/pink_double_tulips.png)',
    license: 'Client studio asset',
  },

  // --- Antique Museum Lace & Crisp Vector Lace Trims ---
  metBobbinLaceTrim: {
    id: 'metBobbinLaceTrim',
    src: laceMetBobbinTrim,
    width: 612,
    height: 297,
    aspectRatio: 612 / 297,
    format: 'webp',
    transparent: true,
    use: 'lace-trim',
    alt: 'Антикварная кружевная кайма с фестонами XVII века',
    provenance:
      'Metropolitan Museum of Art Open Access — Italian Cutwork and Bobbin Lace Border, late 16th–early 17th c. (Wikimedia Commons File:Border with cutwork and bobbin lace MET DP5383.jpg)',
    license: 'CC0 1.0 Public Domain',
  },
  metGrospointLace: {
    id: 'metGrospointLace',
    src: laceMetGrospoint,
    width: 640,
    height: 471,
    aspectRatio: 640 / 471,
    format: 'webp',
    transparent: true,
    use: 'lace-trim',
    alt: 'Рельефное игольное кружево с флоральным орнаментом XVII века',
    provenance:
      'Metropolitan Museum of Art Open Access — Gros Point Needle Lace Border (Wikimedia Commons File:Gros point needle lace border MET 163606.jpg)',
    license: 'CC0 1.0 Public Domain',
  },
  victorianLaceStripSvg: {
    id: 'victorianLaceStripSvg',
    src: laceVictorianStripSvg,
    width: 320,
    height: 48,
    aspectRatio: 320 / 48,
    format: 'svg',
    transparent: true,
    use: 'lace-trim',
    alt: 'Повторяющаяся векторная кружевная кайма с ботаническими фестонами',
    provenance: 'Bespoke seamless SVG lace ornament authored for Masha Tattoo redesign',
    license: 'Project original',
  },

  // --- Gothic Arches & Engraved Seals ---
  gothicArchFiligreeSvg: {
    id: 'gothicArchFiligreeSvg',
    src: gothicArchFiligreeSvg,
    width: 420,
    height: 560,
    aspectRatio: 420 / 560,
    format: 'svg',
    transparent: true,
    use: 'gothic-frame',
    alt: 'Стрельчатая готическая арка с ботанической филигранью и шипами',
    provenance: 'Bespoke pointed Gothic lancet arch filigree frame SVG authored for Masha Tattoo redesign',
    license: 'Project original',
  },
  colophonBotanicalSealSvg: {
    id: 'colophonBotanicalSealSvg',
    src: colophonBotanicalSealSvg,
    width: 220,
    height: 220,
    aspectRatio: 1,
    format: 'svg',
    transparent: true,
    use: 'gothic-frame',
    alt: 'Гравированная ботаническая печать колофона',
    provenance: 'Bespoke botanical engraving colophon seal SVG authored for Masha Tattoo redesign',
    license: 'Project original',
  },

  // --- Archival Herbarium & Architectural Engraving Plates ---
  haeckelFilicinaePlate: {
    id: 'haeckelFilicinaePlate',
    src: plateHaeckelFilicinae,
    width: 694,
    height: 960,
    aspectRatio: 694 / 960,
    format: 'webp',
    transparent: false,
    use: 'engraving-plate',
    alt: 'Ботаническая литография папоротников Эрнста Геккеля',
    provenance:
      'Ernst Haeckel, Kunstformen der Natur (1904), Plate 92: Filicinae — Wikimedia Commons (File:Haeckel Filicinae.jpg)',
    license: 'Public Domain',
  },
  nordicThistlePlate: {
    id: 'nordicThistlePlate',
    src: plateThistleNordic,
    width: 764,
    height: 1100,
    aspectRatio: 764 / 1100,
    format: 'webp',
    transparent: false,
    use: 'engraving-plate',
    alt: 'Северная ботаническая таблица чертополоха Cirsium oleraceum',
    provenance:
      'Carl Lindman, Billeder af Nordens Flora (1917), Cirsium oleraceum — Wikimedia Commons',
    license: 'Public Domain',
  },
  lilyRedoutePlate: {
    id: 'lilyRedoutePlate',
    src: plateLilyRedoute,
    width: 745,
    height: 1100,
    aspectRatio: 745 / 1100,
    format: 'webp',
    transparent: false,
    use: 'engraving-plate',
    alt: 'Гербарная таблица белой лилии Пьера-Жозефа Редуте',
    provenance:
      'Pierre-Joseph Redouté, Les Liliacées (1802–1816), Lilium candidum — Wikimedia Commons (File:Lilium candidum in Les liliacees.jpg)',
    license: 'Public Domain',
  },
  piranesiGothicArchPlate: {
    id: 'piranesiGothicArchPlate',
    src: platePiranesiGothicArch,
    width: 920,
    height: 702,
    aspectRatio: 920 / 702,
    format: 'webp',
    transparent: false,
    use: 'engraving-plate',
    alt: 'Офорт готических сводов и арок Джованни Баттиста Пиранези',
    provenance:
      'Giovanni Battista Piranesi, The Gothic Arch from Carceri d’invenzione — Metropolitan Museum of Art Open Access (Wikimedia Commons File:The Gothic Arch, from Carceri d’invenzione MET DP828196.jpg)',
    license: 'CC0 1.0 Public Domain',
  },

  // --- Atmospheric Moodboard Photographs (Masha's authentic studio mood) ---
  moodLinocutLace: {
    id: 'moodLinocutLace',
    src: moodLinocutLace,
    width: 768,
    height: 1024,
    aspectRatio: 768 / 1024,
    format: 'webp',
    transparent: false,
    use: 'mood-photo',
    alt: 'Оттиск линогравюры рыбы в обрамлении кружевной тесьмы',
    provenance:
      'Artist moodboard archive (warm espresso-bone chiaroscuro grade preserving authentic linocut print & lace texture)',
    license: 'Client studio asset',
  },
  moodPetersburgBirches: {
    id: 'moodPetersburgBirches',
    src: moodPetersburgBirches,
    width: 1024,
    height: 768,
    aspectRatio: 1024 / 768,
    format: 'webp',
    transparent: false,
    use: 'mood-photo',
    alt: 'Пасмурный петербургский сквер с тёмными стволами берёз и чугунной оградой',
    provenance: 'Artist moodboard archive (atmospheric St. Petersburg monochrome film grade)',
    license: 'Client studio asset',
  },
  moodLaceChrysanthemums: {
    id: 'moodLaceChrysanthemums',
    src: moodLaceChrysanthemums,
    width: 819,
    height: 1024,
    aspectRatio: 819 / 1024,
    format: 'webp',
    transparent: false,
    use: 'mood-photo',
    alt: 'Коллаж с сухими хризантемами, кружевным сердцем и жемчугом',
    provenance: 'Artist moodboard archive (warm archival tone grade)',
    license: 'Client studio asset',
  },
} as const satisfies Record<string, RedesignAsset>;

export type RedesignAssetId = keyof typeof REDESIGN_ASSETS;

export const REDESIGN_ASSET_LIST: readonly RedesignAsset[] = Object.values(REDESIGN_ASSETS);

export const HERO_PLANE_ASSETS: readonly RedesignAsset[] = REDESIGN_ASSET_LIST.filter(
  (asset) => asset.use === 'hero-plane',
);

export const LACE_TRIM_ASSETS: readonly RedesignAsset[] = REDESIGN_ASSET_LIST.filter(
  (asset) => asset.use === 'lace-trim',
);

export const ENGRAVING_PLATE_ASSETS: readonly RedesignAsset[] = REDESIGN_ASSET_LIST.filter(
  (asset) => asset.use === 'engraving-plate',
);

export const MOOD_PHOTO_ASSETS: readonly RedesignAsset[] = REDESIGN_ASSET_LIST.filter(
  (asset) => asset.use === 'mood-photo',
);

export const GOTHIC_FRAME_ASSETS: readonly RedesignAsset[] = REDESIGN_ASSET_LIST.filter(
  (asset) => asset.use === 'gothic-frame',
);

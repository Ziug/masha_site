import { useCallback, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY } from '../config/siteConfig';
import { WORKS, type TattooWork, type WorkCategory } from '../data/works';
import { useNavigate } from '../router';
import { trackGoal } from '../utils/analytics';
import { BotanicalDrift } from './BotanicalDrift';
import { GothicCorners, LaceTrim } from './EngravedOrnaments';
import { SpecimenLightbox } from './SpecimenLightbox';
import { LaceVeilCanvas } from './three/LaceVeilCanvas';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface SelectedWorksProps {
  onBookSimilar?: (work: TattooWork) => void;
}

interface IndexedWork {
  work: TattooWork;
  index: number;
}

type FolioRow =
  | { kind: 'single'; items: IndexedWork[] }
  | { kind: 'diptych-wide-left'; items: IndexedWork[] }
  | { kind: 'diptych-wide-right'; items: IndexedWork[] }
  | { kind: 'trio'; items: IndexedWork[] };

function formatFolioNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

/**
 * Builds an asymmetric museum folio layout for items after the opening centerpiece (01),
 * guaranteeing zero orphan cards for any filtered length (1..12+).
 */
function buildFolioRows(rest: IndexedWork[]): FolioRow[] {
  if (rest.length === 0) return [];
  if (rest.length === 1) return [{ kind: 'single', items: rest }];
  if (rest.length === 2) return [{ kind: 'diptych-wide-left', items: rest }];
  if (rest.length === 3) return [{ kind: 'trio', items: rest }];

  const rows: FolioRow[] = [{ kind: 'diptych-wide-left', items: rest.slice(0, 2) }];
  let cursor = 2;

  while (cursor < rest.length) {
    const remaining = rest.length - cursor;
    if (remaining === 4) {
      rows.push({ kind: 'diptych-wide-right', items: rest.slice(cursor, cursor + 2) });
      rows.push({ kind: 'diptych-wide-left', items: rest.slice(cursor + 2, cursor + 4) });
      break;
    }
    if (remaining === 2) {
      rows.push({ kind: 'diptych-wide-right', items: rest.slice(cursor, cursor + 2) });
      break;
    }
    if (remaining === 1) {
      rows.push({ kind: 'single', items: rest.slice(cursor, cursor + 1) });
      break;
    }
    rows.push({ kind: 'trio', items: rest.slice(cursor, cursor + 3) });
    cursor += 3;
  }

  return rows;
}

interface ActiveDeckCardProps {
  work: TattooWork;
  workIndex: number;
  exitDir: number;
  canSwipe: boolean;
  prefersReduced: boolean;
  onStep: (delta: number) => void;
  onOpenLightbox: (index: number, trigger?: HTMLElement | null) => void;
}

/**
 * Isolated active card for the mobile Pressed-Folio Swipe Deck with its own local `x`
 * motion value so an entering card never shares drag state with an exiting card.
 */
function ActiveDeckCard({
  work,
  workIndex,
  exitDir,
  canSwipe,
  prefersReduced,
  onStep,
  onOpenLightbox,
}: ActiveDeckCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 0, 240], [-9, 0, 9]);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const wasDragging = useRef(false);

  const handleDragStart = () => {
    wasDragging.current = true;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipedFar = Math.abs(info.offset.x) > 55;
    const flickedFast = Math.abs(info.velocity.x) > 280;

    if (canSwipe && (swipedFar || flickedFast)) {
      const direction = info.offset.x < 0 || info.velocity.x < -280 ? 1 : -1;
      onStep(direction);
    } else {
      animate(x, 0, {
        type: 'spring',
        stiffness: 420,
        damping: 32,
        velocity: info.velocity.x,
      });
    }

    requestAnimationFrame(() => {
      wasDragging.current = false;
    });
  };

  return (
    <m.div
      drag={canSwipe ? 'x' : false}
      dragConstraints={{ left: -340, right: 340 }}
      dragElastic={0.14}
      dragMomentum={false}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onPointerDown={(e) => {
        pointerDownPos.current = { x: e.clientX, y: e.clientY };
      }}
      onClick={(e) => {
        if (wasDragging.current) return;
        if (pointerDownPos.current) {
          const dist = Math.hypot(
            e.clientX - pointerDownPos.current.x,
            e.clientY - pointerDownPos.current.y
          );
          if (dist > 8) return;
        }
        onOpenLightbox(workIndex, e.currentTarget);
      }}
      style={{
        x,
        rotate: prefersReduced ? 0 : rotate,
        touchAction: 'pan-y',
      }}
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, x: exitDir * 28 }
      }
      animate={{
        opacity: 1,
        scale: 1,
        x: 0,
        rotate: 0,
      }}
      exit={
        prefersReduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              x: exitDir * -220,
              rotate: exitDir * -9,
              transition: { duration: 0.22, ease: EASE_OUT },
            }
      }
      transition={{ duration: prefersReduced ? 0.05 : 0.28, ease: EASE_OUT }}
      role="button"
      tabIndex={0}
      aria-label={`${work.title}, ${work.placement}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox(workIndex, e.currentTarget);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          onStep(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          onStep(-1);
        }
      }}
      className="group absolute inset-0 z-30 cursor-grab border border-brass/35 bg-forest-deep p-2.5 shadow-[0_24px_56px_rgba(0,0,0,0.58)] active:cursor-grabbing sm:p-3.5"
    >
      <GothicCorners className="text-brass/70 transition-colors duration-200 group-hover:text-brass" />
      <div className="relative h-full w-full overflow-hidden bg-forest-deep">
        <img
          src={work.card ?? work.image}
          alt={work.alt}
          width={work.width ?? 760}
          height={work.height ?? 1013}
          draggable={false}
          loading="eager"
          fetchPriority="high"
          style={{
            objectPosition: work.objectPosition ?? '50% 50%',
            transform: work.cropScale ? `scale(${work.cropScale})` : undefined,
          }}
          className="pointer-events-none h-full w-full object-cover select-none"
        />

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onOpenLightbox(workIndex, e.currentTarget);
          }}
          aria-label={`${COPY.works.lightbox.zoomIn}: ${work.title}`}
          className="absolute right-3 bottom-3 inline-flex h-11 w-11 items-center justify-center border border-brass/45 bg-forest-deep/85 text-bone/90 backdrop-blur-xs transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-deep hover:text-bone active:scale-[0.94]"
        >
          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </m.div>
  );
}

interface DesktopFolioPlateProps {
  work: TattooWork;
  index: number;
  aspectClass: string;
  onOpen: (index: number, trigger?: HTMLElement | null) => void;
  onBookSimilar: (work: TattooWork) => void;
}

function DesktopFolioPlate({
  work,
  index,
  aspectClass,
  onOpen,
  onBookSimilar,
}: DesktopFolioPlateProps) {
  const folioNum = formatFolioNumber(index);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative border border-brass/30 bg-forest-deep p-3 shadow-[0_20px_52px_rgba(0,0,0,0.52)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brass/70">
        <GothicCorners className="text-brass/55 transition-colors duration-200 group-hover:text-brass" />

        <button
          type="button"
          onClick={(e) => onOpen(index, e.currentTarget)}
          aria-label={`${COPY.works.lightbox.zoomIn}: ${work.title}`}
          className="relative block w-full cursor-pointer text-left focus-visible:outline-offset-4 active:scale-[0.992]"
        >
          <div className={`relative w-full overflow-hidden bg-forest-deep ${aspectClass}`}>
            <img
              src={work.card ?? work.image}
              alt={work.alt}
              width={work.width ?? 760}
              height={work.height ?? 1013}
              loading={index < 4 ? 'eager' : 'lazy'}
              decoding={index < 4 ? 'sync' : 'async'}
              style={{
                objectPosition: work.objectPosition ?? '50% 50%',
                transform: work.cropScale ? `scale(${work.cropScale})` : undefined,
              }}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
            />

            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-brass/45 bg-forest-deep/85 text-bone/90 opacity-0 backdrop-blur-xs transition-[opacity,border-color] duration-200 group-hover:border-brass group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            </span>
          </div>
        </button>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-display text-lg leading-none text-brass/80 tabular-nums">
              {folioNum}
            </span>
            <h3 className="font-display text-2xl leading-snug font-normal text-bone">
              {work.title}
            </h3>
            {work.healed === true && (
              <span className="inline-flex shrink-0 items-center border border-brass/38 bg-forest-card/80 px-2 py-0.5 text-[11px] tracking-[0.06em] text-brass uppercase">
                {COPY.works.lightbox.healedBadge}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-muted">{work.placement}</p>
        </div>

        <button
          type="button"
          onClick={() => onBookSimilar(work)}
          className="group/btn -my-1.5 inline-flex min-h-[44px] shrink-0 items-center text-[11px] font-medium tracking-[0.1em] text-brass uppercase transition-colors duration-150 hover:text-bone active:scale-[0.97]"
        >
          <span className="border-b border-brass/40 pb-0.5 transition-colors duration-150 group-hover/btn:border-bone">
            {COPY.works.lightbox.bookSimilar}
          </span>
        </button>
      </div>
    </article>
  );
}

export function SelectedWorks({ onBookSimilar }: SelectedWorksProps = {}) {
  const prefersReduced = useReducedMotion() ?? false;
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDir, setExitDir] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const showFilters = WORKS.length >= 7;

  const visibleWorks = useMemo(() => {
    if (!showFilters || activeCategory === 'all') return WORKS;
    return WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory, showFilters]);

  const featuredWork = visibleWorks[0] ?? null;
  const folioRows = useMemo(
    () =>
      buildFolioRows(
        visibleWorks.slice(1).map((work, offset) => ({ work, index: offset + 1 }))
      ),
    [visibleWorks]
  );

  const count = visibleWorks.length;
  const safeIndex = activeIndex % Math.max(1, count);
  const activeWork = visibleWorks[safeIndex] ?? visibleWorks[0];
  const nextWork = count > 1 ? visibleWorks[(safeIndex + 1) % count] : null;
  const thirdWork = count > 2 ? visibleWorks[(safeIndex + 2) % count] : null;

  const stepCard = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      setExitDir(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  const selectCard = (targetIdx: number) => {
    if (targetIdx === safeIndex) return;
    setExitDir(targetIdx > safeIndex ? 1 : -1);
    setActiveIndex(targetIdx);
  };

  const openLightbox = useCallback(
    (index: number, trigger?: HTMLElement | null) => {
      if (trigger) lastTriggerRef.current = trigger;
      const targetWork = visibleWorks[index];
      if (targetWork) {
        trackGoal('open_lightbox', { work: targetWork.id });
      }
      setLightboxIndex(index);
    },
    [visibleWorks]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      if (skipFocusRestoreRef.current) {
        skipFocusRestoreRef.current = false;
        return;
      }
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleBookSimilar = useCallback(
    (work: TattooWork) => {
      if (onBookSimilar) {
        onBookSimilar(work);
      } else {
        trackGoal('book_similar_from_lightbox', { work: work.id });
        navigate('/#booking');
      }
    },
    [onBookSimilar, navigate]
  );

  const handleBookSimilarFromLightbox = useCallback(
    (work: TattooWork) => {
      skipFocusRestoreRef.current = true;
      handleBookSimilar(work);
    },
    [handleBookSimilar]
  );

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative overflow-hidden bg-bark-espresso"
    >
      {/* Living WebGL Victorian Lace & Chiaroscuro Silk Veil (aspect-safe on mobile & desktop) */}
      <LaceVeilCanvas className="z-0" />

      {/* Subtle architectural Piranesi etching watermark in upper-right margin */}
      <img
        src={REDESIGN_ASSETS.piranesiGothicArchPlate.src}
        alt=""
        aria-hidden="true"
        width={REDESIGN_ASSETS.piranesiGothicArchPlate.width}
        height={REDESIGN_ASSETS.piranesiGothicArchPlate.height}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute top-12 right-0 z-[1] hidden w-[420px] opacity-[0.07] mix-blend-screen select-none lg:block"
      />

      {/* Top Repeating Victorian Lace Crown */}
      <LaceTrim className="relative z-10" />

      {/* Quiet botanical engravings framing wide viewport margins */}
      <BotanicalDrift
        src={REDESIGN_ASSETS.fernBradburyCutout.src}
        width={REDESIGN_ASSETS.fernBradburyCutout.width}
        height={REDESIGN_ASSETS.fernBradburyCutout.height}
        origin="top left"
        variant="alt"
        parallax={22}
        className="absolute top-36 -left-16 z-[1] hidden w-48 opacity-25 xl:block xl:w-56"
      />
      <BotanicalDrift
        src={REDESIGN_ASSETS.trailingVineArch.src}
        width={REDESIGN_ASSETS.trailingVineArch.width}
        height={REDESIGN_ASSETS.trailingVineArch.height}
        origin="bottom right"
        variant="slow"
        parallax={20}
        className="absolute -right-12 bottom-20 z-[1] hidden w-48 opacity-35 xl:block xl:w-52"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
        {/* Heading + Apothecary Index Underlined Filter Tabs */}
        <div className="mb-10 flex flex-col gap-5 border-b border-brass/20 pb-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <h2
            id="works-heading"
            className="font-display text-4xl font-normal tracking-[-0.015em] text-bone sm:text-5xl lg:text-[3.75rem]"
          >
            {COPY.works.heading}
          </h2>

          {showFilters && (
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-7"
              role="tablist"
              aria-label="Стиль"
            >
              {(['all', 'botanical', 'ornamental', 'graphic', 'illustrative'] as const).map(
                (cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveCategory(cat);
                        setActiveIndex(0);
                      }}
                      className={`relative inline-flex min-h-[44px] items-center gap-2 border-b-2 text-xs tracking-[0.09em] uppercase transition-[border-color,color,transform] duration-150 active:scale-[0.97] ${
                        active
                          ? 'border-brass font-medium text-bone'
                          : 'border-transparent text-muted hover:border-brass/40 hover:text-bone'
                      }`}
                    >
                      {active && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 8 8"
                          className="h-2 w-2 shrink-0 text-brass"
                          fill="currentColor"
                        >
                          <path d="M4 0L8 4L4 8L0 4Z" />
                        </svg>
                      )}
                      <span>
                        {cat === 'all' ? COPY.works.allFilter : COPY.works.categories[cat]}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>

        {/* DESKTOP (lg+): Asymmetric Museum Herbarium Folio (zero scroll opacity hide, zero orphans) */}
        <div className="hidden space-y-14 lg:block xl:space-y-16">
          {/* Featured Opening Spread (01) */}
          {featuredWork && (
            <article className="grid grid-cols-12 items-stretch gap-8 xl:gap-10">
              <div className="group relative col-span-7 border border-brass/34 bg-forest-deep p-3.5 shadow-[0_24px_64px_rgba(0,0,0,0.58)] transition-[border-color] duration-200 hover:border-brass/75">
                <GothicCorners className="text-brass/65 transition-colors duration-200 group-hover:text-brass" />
                <button
                  type="button"
                  onClick={(e) => openLightbox(0, e.currentTarget)}
                  aria-label={`${COPY.works.lightbox.zoomIn}: ${featuredWork.title}`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-offset-4 active:scale-[0.992]"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-forest-deep">
                    <img
                      src={featuredWork.card ?? featuredWork.image}
                      alt={featuredWork.alt}
                      width={featuredWork.width ?? 760}
                      height={featuredWork.height ?? 1013}
                      loading="eager"
                      decoding="sync"
                      style={{
                        objectPosition: featuredWork.objectPosition ?? '50% 50%',
                        transform: featuredWork.cropScale
                          ? `scale(${featuredWork.cropScale})`
                          : undefined,
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 bottom-3.5 inline-flex h-10 w-10 items-center justify-center border border-brass/50 bg-forest-deep/85 text-bone/90 opacity-0 backdrop-blur-xs transition-[opacity,border-color] duration-200 group-hover:border-brass group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </button>
              </div>

              {/* Archival Dossier Panel */}
              <div className="col-span-5 flex flex-col justify-between border-t border-b border-brass/24 py-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-6xl leading-none text-brass/45 tabular-nums select-none">
                      01
                    </span>
                    {featuredWork.healed === true && (
                      <span className="inline-flex items-center border border-brass/40 bg-forest-card/80 px-2.5 py-0.5 text-[11px] tracking-[0.07em] text-brass uppercase">
                        {COPY.works.lightbox.healedBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-4xl leading-[1.06] font-normal text-bone xl:text-[2.75rem]">
                    {featuredWork.title}
                  </h3>

                  {featuredWork.note && (
                    <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">
                      {featuredWork.note}
                    </p>
                  )}

                  <dl className="mt-7 divide-y divide-brass/16 border-t border-b border-brass/16 text-xs">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="tracking-[0.06em] text-sage uppercase">
                        {COPY.works.lightbox.placementLabel}
                      </dt>
                      <dd className="text-right text-bone/90">{featuredWork.placement}</dd>
                    </div>
                    {featuredWork.technique && (
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="tracking-[0.06em] text-sage uppercase">
                          {COPY.works.lightbox.techniqueLabel}
                        </dt>
                        <dd className="text-right text-bone/90">{featuredWork.technique}</dd>
                      </div>
                    )}
                    {featuredWork.approxSize && (
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="tracking-[0.06em] text-sage uppercase">
                          {COPY.works.lightbox.sizeLabel}
                        </dt>
                        <dd className="text-right text-bone/90 tabular-nums">
                          {featuredWork.approxSize}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookSimilar(featuredWork)}
                    className="inline-flex min-h-[46px] items-center justify-center border border-brass/80 bg-brass/15 px-5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/25 active:scale-[0.97]"
                  >
                    {COPY.works.lightbox.bookSimilar}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => openLightbox(0, e.currentTarget)}
                    className="inline-flex min-h-[46px] items-center gap-2 border border-brass/35 bg-forest-card/65 px-5 text-xs font-medium tracking-[0.1em] text-bone/90 uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card hover:text-bone active:scale-[0.97]"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
                    <span>{COPY.works.lightbox.zoomIn}</span>
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Rhythmic Asymmetric Folio Rows (02..N) */}
          {folioRows.map((row, rowIdx) => {
            if (row.kind === 'single' && row.items[0]) {
              const { work, index } = row.items[0];
              return (
                <div key={`row-single-${work.id}`} className="grid grid-cols-12 items-center gap-8 xl:gap-10">
                  <div className="col-span-6">
                    <DesktopFolioPlate
                      work={work}
                      index={index}
                      aspectClass="aspect-[3/4]"
                      onOpen={openLightbox}
                      onBookSimilar={handleBookSimilar}
                    />
                  </div>
                  <div className="col-span-6 border-t border-brass/20 pt-6">
                    <span className="font-display text-4xl text-brass/45 tabular-nums">
                      {formatFolioNumber(index)}
                    </span>
                    <h3 className="mt-3 font-display text-3xl font-normal text-bone">
                      {work.title}
                    </h3>
                    {work.note && (
                      <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted">
                        {work.note}
                      </p>
                    )}
                    {work.technique && (
                      <p className="mt-3 text-xs text-sage">{work.technique}</p>
                    )}
                  </div>
                </div>
              );
            }

            if (row.kind === 'diptych-wide-left' || row.kind === 'diptych-wide-right') {
              const [first, second] = row.items;
              const wideLeft = row.kind === 'diptych-wide-left';
              return (
                <div
                  key={`row-diptych-${rowIdx}-${first.work.id}`}
                  className="grid grid-cols-12 items-end gap-8 xl:gap-10"
                >
                  <div className={wideLeft ? 'col-span-7' : 'col-span-5'}>
                    <DesktopFolioPlate
                      work={first.work}
                      index={first.index}
                      aspectClass={wideLeft ? 'aspect-[4/3]' : 'aspect-[3/4]'}
                      onOpen={openLightbox}
                      onBookSimilar={handleBookSimilar}
                    />
                  </div>
                  {second && (
                    <div className={wideLeft ? 'col-span-5' : 'col-span-7'}>
                      <DesktopFolioPlate
                        work={second.work}
                        index={second.index}
                        aspectClass={wideLeft ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                        onOpen={openLightbox}
                        onBookSimilar={handleBookSimilar}
                      />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={`row-trio-${rowIdx}-${row.items[0]?.work.id ?? rowIdx}`}
                className="grid grid-cols-3 gap-8 xl:gap-10"
              >
                {row.items.map(({ work, index }) => (
                  <DesktopFolioPlate
                    key={work.id}
                    work={work}
                    index={index}
                    aspectClass="aspect-[3/4]"
                    onOpen={openLightbox}
                    onBookSimilar={handleBookSimilar}
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* MOBILE / TABLET (< lg): Elevated Pressed-Folio Swipe Deck */}
        <div className="grid grid-cols-1 items-center gap-10 lg:hidden">
          <div className="flex flex-col items-center">
            <div
              className="relative mx-auto aspect-[3/4] w-full max-w-[300px] sm:max-w-[360px]"
              style={{ touchAction: 'pan-y' }}
            >
              {thirdWork && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 origin-center border border-brass/22 bg-forest-deep p-2.5 opacity-55 shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-300 sm:p-3.5"
                  style={{
                    transform: prefersReduced
                      ? 'scale(0.92)'
                      : 'translate3d(-10px, 14px, 0) rotate(-2.2deg) scale(0.92)',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden bg-forest-deep">
                    <img
                      src={thirdWork.card ?? thirdWork.image}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: thirdWork.objectPosition ?? '50% 50%' }}
                      className="h-full w-full object-cover brightness-[0.75] select-none"
                    />
                  </div>
                </div>
              )}

              {nextWork && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 origin-center border border-brass/28 bg-forest-deep p-2.5 opacity-85 shadow-[0_18px_42px_rgba(0,0,0,0.52)] transition-transform duration-300 sm:p-3.5"
                  style={{
                    transform: prefersReduced
                      ? 'scale(0.96)'
                      : 'translate3d(11px, 7px, 0) rotate(2.4deg) scale(0.96)',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden bg-forest-deep">
                    <img
                      src={nextWork.card ?? nextWork.image}
                      alt=""
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      style={{ objectPosition: nextWork.objectPosition ?? '50% 50%' }}
                      className="h-full w-full object-cover brightness-[0.82] select-none"
                    />
                  </div>
                </div>
              )}

              <AnimatePresence initial={false} mode="popLayout" custom={exitDir}>
                {activeWork && (
                  <ActiveDeckCard
                    key={activeWork.id}
                    work={activeWork}
                    workIndex={safeIndex}
                    exitDir={exitDir}
                    canSwipe={count > 1}
                    prefersReduced={prefersReduced}
                    onStep={stepCard}
                    onOpenLightbox={openLightbox}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {activeWork && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-brass/22 pb-4">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-lg leading-none text-brass tabular-nums">
                    {safeIndex + 1}
                  </span>
                  <span className="text-xs tracking-[0.08em] text-muted tabular-nums">
                    {COPY.works.lightbox.ofWord} {count}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepCard(-1)}
                    aria-label={COPY.works.lightbox.prev}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/38 bg-forest-card/70 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.95]"
                  >
                    <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCard(1)}
                    aria-label={COPY.works.lightbox.next}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/38 bg-forest-card/70 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.95]"
                  >
                    <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>

              <div className="min-h-[104px] pt-5">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={activeWork.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReduced ? 0.05 : 0.18, ease: EASE_OUT }}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-3xl font-normal text-bone">
                        {activeWork.title}
                      </h3>
                      {activeWork.healed === true && (
                        <span className="inline-flex shrink-0 items-center border border-brass/40 bg-forest-card/80 px-2 py-0.5 text-[11px] tracking-[0.06em] text-brass uppercase">
                          {COPY.works.lightbox.healedBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-muted">{activeWork.placement}</p>
                    {activeWork.technique && (
                      <p className="mt-1 text-xs text-sage">{activeWork.technique}</p>
                    )}
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="mt-5">
                <div
                  className="flex gap-2.5 overflow-x-auto pb-2"
                  style={{ touchAction: 'pan-x' }}
                  role="tablist"
                  aria-label="Выбор работы"
                >
                  {visibleWorks.map((item, idx) => {
                    const isSelected = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={item.title}
                        onClick={() => selectCard(idx)}
                        className={`relative h-20 w-16 shrink-0 overflow-hidden border p-1 transition-[border-color,opacity,transform] duration-150 active:scale-[0.95] ${
                          isSelected
                            ? 'border-brass bg-forest-deep opacity-100'
                            : 'border-border-bark bg-forest-deep/60 opacity-55 hover:border-brass/50 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={item.thumb ?? item.card ?? item.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
                <button
                  type="button"
                  onClick={(e) => openLightbox(safeIndex, e.currentTarget)}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.1em] text-bone/90 uppercase transition-colors duration-150 hover:text-bone active:scale-[0.97]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
                  <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                    {COPY.works.lightbox.zoomIn}
                  </span>
                </button>

                <span aria-hidden="true" className="h-3 w-px bg-brass/35" />

                <button
                  type="button"
                  onClick={() => handleBookSimilar(activeWork)}
                  className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.1em] text-brass uppercase transition-colors duration-150 hover:text-bone active:scale-[0.97]"
                >
                  <span className="border-b border-brass/45 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                    {COPY.works.lightbox.bookSimilar}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Repeating Victorian Lace Trim */}
      <LaceTrim flip className="relative z-10" />

      <SpecimenLightbox
        works={visibleWorks}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={(nextIdx) => {
          setActiveIndex(nextIdx);
          setLightboxIndex(nextIdx);
        }}
        onBookSimilar={handleBookSimilarFromLightbox}
      />
    </section>
  );
}

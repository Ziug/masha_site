import { useCallback, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import greenLeafyVine from '../assets/flora/green_leafy_vine.png';
import purpleParrotTulips from '../assets/flora/purple_parrot_tulips.png';
import { COPY } from '../config/siteConfig';
import { WORKS, type TattooWork, type WorkCategory } from '../data/works';
import { BotanicalDrift } from './BotanicalDrift';
import { EngravedCorners, LaceDivider } from './EngravedOrnaments';
import { SpecimenLightbox } from './SpecimenLightbox';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
 * Isolated active card for the mobile Herbarium Card Deck with its own local `x`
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
    <motion.div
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
      className="engraved-frame group absolute inset-0 z-30 cursor-grab bg-bark-espresso p-2.5 shadow-[0_24px_56px_rgba(0,0,0,0.52)] active:cursor-grabbing sm:p-3.5"
    >
      <EngravedCorners className="text-brass/65 transition-colors duration-200 group-hover:text-brass" />
      <div className="relative h-full w-full overflow-hidden bg-forest-deep">
        <img
          src={work.image}
          alt={work.alt}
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
          className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center border border-brass/40 bg-forest-deep/85 text-bone/90 backdrop-blur-xs transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-deep hover:text-bone active:scale-[0.94]"
        >
          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </motion.div>
  );
}

export function SelectedWorks() {
  const prefersReduced = useReducedMotion() ?? false;
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDir, setExitDir] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const showFilters = WORKS.length >= 7;

  const visibleWorks = useMemo(() => {
    if (!showFilters || activeCategory === 'all') return WORKS;
    return WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory, showFilters]);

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

  const openLightbox = useCallback((index: number, trigger?: HTMLElement | null) => {
    if (trigger) lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  }, []);

  const closeLightbox = () => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative overflow-hidden bg-forest-deep pt-8 pb-24 sm:pt-12 sm:pb-32"
    >
      <LaceDivider className="mb-14 px-5 sm:mb-20" />

      {/* Quiet botanical margins */}
      <BotanicalDrift
        src={purpleParrotTulips}
        origin="top left"
        variant="alt"
        parallax={24}
        className="absolute top-28 -left-14 z-0 hidden w-48 opacity-45 lg:block xl:w-56"
      />
      <BotanicalDrift
        src={greenLeafyVine}
        origin="bottom right"
        variant="slow"
        parallax={22}
        className="absolute -right-12 bottom-16 z-0 hidden w-56 opacity-45 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <h2
            id="works-heading"
            className="font-display text-4xl font-normal tracking-[-0.01em] text-bone sm:text-5xl lg:text-[3.5rem]"
          >
            {COPY.works.heading}
          </h2>

          {showFilters && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Стиль">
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
                      className={`min-h-[40px] border px-4 text-xs tracking-[0.06em] transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                        active
                          ? 'border-brass/80 bg-brass/15 text-bone'
                          : 'border-border-moss bg-transparent text-muted hover:border-brass/45 hover:text-bone'
                      }`}
                    >
                      {cat === 'all' ? COPY.works.allFilter : COPY.works.categories[cat]}
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>

        {/* DESKTOP (PC): Dedicated Gallery Grid */}
        <div
          className={`hidden lg:grid lg:gap-8 xl:gap-10 ${
            visibleWorks.length === 1
              ? 'lg:grid-cols-1 max-w-md'
              : visibleWorks.length === 2
                ? 'lg:grid-cols-2 max-w-3xl'
                : 'lg:grid-cols-3'
          }`}
        >
          {visibleWorks.map((work, idx) => (
            <motion.article
              key={work.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: EASE_OUT }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`${COPY.works.lightbox.zoomIn}: ${work.title}`}
                className="engraved-frame relative block w-full cursor-pointer bg-bark-espresso p-3 text-left shadow-[0_18px_44px_rgba(0,0,0,0.42)] transition-[border-color,transform] duration-200 hover:border-brass/70 active:scale-[0.99]"
              >
                <EngravedCorners className="text-brass/50 transition-colors duration-200 group-hover:text-brass/90" />

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-forest-deep">
                  <img
                    src={work.card ?? work.image}
                    alt={work.alt}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding={idx < 3 ? 'sync' : 'async'}
                    style={{
                      objectPosition: work.objectPosition ?? '50% 50%',
                      transform: work.cropScale ? `scale(${work.cropScale})` : undefined,
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-brass/40 bg-forest-deep/85 text-bone/90 opacity-0 backdrop-blur-xs transition-[opacity,border-color] duration-200 group-hover:opacity-100 group-hover:border-brass"
                  >
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </div>
              </button>

              <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
                <h3 className="font-display text-2xl font-normal text-bone">
                  {work.title}
                </h3>
                <span className="shrink-0 text-xs text-muted">{work.placement}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* MOBILE / TABLET (< lg): Tactile Herbarium Card Deck */}
        <div className="grid grid-cols-1 items-center gap-10 lg:hidden">
          <div className="flex flex-col items-center">
            <div
              className="relative mx-auto aspect-[3/4] w-full max-w-[300px] sm:max-w-[360px]"
              style={{ touchAction: 'pan-y' }}
            >
              {thirdWork && (
                <div
                  aria-hidden="true"
                  className="engraved-frame pointer-events-none absolute inset-0 z-10 origin-center bg-bark-espresso p-2.5 opacity-55 shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-transform duration-300 sm:p-3.5"
                  style={{
                    transform: prefersReduced
                      ? 'scale(0.92)'
                      : 'translate3d(-10px, 14px, 0) rotate(-2.2deg) scale(0.92)',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden bg-forest-deep">
                    <img
                      src={thirdWork.image}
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
                  className="engraved-frame pointer-events-none absolute inset-0 z-20 origin-center bg-bark-espresso p-2.5 opacity-85 shadow-[0_18px_42px_rgba(0,0,0,0.45)] transition-transform duration-300 sm:p-3.5"
                  style={{
                    transform: prefersReduced
                      ? 'scale(0.96)'
                      : 'translate3d(11px, 7px, 0) rotate(2.4deg) scale(0.96)',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden bg-forest-deep">
                    <img
                      src={nextWork.image}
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
              <div className="flex items-center justify-between gap-4 border-b border-brass/20 pb-4">
                <span className="text-xs tracking-[0.08em] text-muted tabular-nums">
                  {safeIndex + 1} {COPY.works.lightbox.ofWord} {count}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepCard(-1)}
                    aria-label={COPY.works.lightbox.prev}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/35 bg-forest-card/65 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.95]"
                  >
                    <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCard(1)}
                    aria-label={COPY.works.lightbox.next}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-brass/35 bg-forest-card/65 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.95]"
                  >
                    <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>

              <div className="min-h-[104px] pt-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeWork.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReduced ? 0.05 : 0.18, ease: EASE_OUT }}
                  >
                    <h3 className="font-display text-3xl font-normal text-bone">
                      {activeWork.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{activeWork.placement}</p>
                    {activeWork.technique && (
                      <p className="mt-1 text-xs text-sage">{activeWork.technique}</p>
                    )}
                  </motion.div>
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
                            ? 'border-brass bg-bark-espresso opacity-100'
                            : 'border-border-moss bg-forest-card/50 opacity-55 hover:border-brass/50 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={item.image}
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

              <div className="mt-4">
                <button
                  type="button"
                  onClick={(e) => openLightbox(safeIndex, e.currentTarget)}
                  className="editorial-link inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.1em] text-bone/90 uppercase transition-colors hover:text-bone active:scale-[0.97]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
                  <span>{COPY.works.lightbox.zoomIn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <SpecimenLightbox
        works={visibleWorks}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={(nextIdx) => {
          setActiveIndex(nextIdx);
          setLightboxIndex(nextIdx);
        }}
      />
    </section>
  );
}

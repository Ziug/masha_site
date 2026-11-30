import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import purpleParrotTulips from '../assets/flora/purple_parrot_tulips.png';
import whiteIrises from '../assets/flora/white_irises.png';
import { WORKS, type TattooWork, type WorkCategory } from '../data/works';
import type { Dictionary, Locale } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';
import { SpecimenLightbox } from './SpecimenLightbox';

interface SelectedWorksProps {
  locale: Locale;
  t: Dictionary;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function SelectedWorks({ locale, t }: SelectedWorksProps) {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Auto-hide category filter pills when WORKS.length < 7
  const showFilters = WORKS.length >= 7;

  const availableCategories = useMemo(() => {
    const set = new Set<WorkCategory>();
    WORKS.forEach((w) => set.add(w.category));
    return Array.from(set);
  }, []);

  const displayedWorks = useMemo(() => {
    if (!showFilters || activeCategory === 'all') return WORKS;
    return WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory, showFilters]);

  const isOddCount = displayedWorks.length % 2 === 1;

  const openLightbox = (index: number, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  /**
   * Auto-balancing 12-column editorial layout (zero orphans for 4 to 12+ works):
   * - Odd count (5, 7, 9...): Index 0 spans centered 8 cols (`md:col-start-3 md:col-span-8`),
   *   remaining even items pair into alternating [7 + 5] and [5 + 7] rows.
   * - Even count (4, 6, 8...): Every pair alternates [7 + 5] and [5 + 7] with subtle vertical
   *   offset (`md:mt-16`) on the narrower plate.
   */
  const getEditorialSpanClass = (index: number) => {
    if (isOddCount && index === 0) {
      return 'md:col-start-3 md:col-span-8';
    }
    const pairIndex = isOddCount ? index - 1 : index;
    const row = Math.floor(pairIndex / 2);
    const isLeft = pairIndex % 2 === 0;
    const rowStartsWide = row % 2 === 0;

    if (rowStartsWide) {
      return isLeft ? 'md:col-span-7' : 'md:col-span-5 md:mt-16';
    }
    return isLeft ? 'md:col-span-5 md:mt-16' : 'md:col-span-7';
  };

  const getPlateIndexLabel = (work: TattooWork, index: number) => {
    if (work.indexLabel) return work.indexLabel;
    const num = String(index + 1).padStart(2, '0');
    return `№ ${num}`;
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative overflow-hidden border-t border-border-moss/60 bg-forest-deep py-20 sm:py-28 lg:py-32"
    >
      {/* Botanical Accents — Dried Burgundy Tulips (Left) & Chiaroscuro White Irises (Right) */}
      <BotanicalDrift
        src={purpleParrotTulips}
        origin="center left"
        variant="alt"
        parallax={28}
        className="absolute top-36 -left-16 z-0 hidden w-56 opacity-45 lg:block"
      />
      <BotanicalDrift
        src={whiteIrises}
        origin="bottom right"
        variant="slow"
        parallax={32}
        className="absolute -right-14 bottom-24 z-0 hidden w-56 opacity-40 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border-moss/70 pb-8 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
              {t.works.eyebrow}
            </p>
            <h2
              id="works-heading"
              className="font-serif text-4xl font-light tracking-[-0.01em] text-bone sm:text-5xl"
            >
              {t.works.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed font-light text-muted">
            {t.works.intro}
          </p>
        </div>

        {/* Auto-appearing Category Filter Pills (shown only when WORKS.length >= 7) */}
        {showFilters && (
          <div
            role="tablist"
            aria-label={t.works.heading}
            className="mb-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[44px] border px-4 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                activeCategory === 'all'
                  ? 'border-bone bg-bone text-forest-deep'
                  : 'border-border-moss bg-forest-card/50 text-sage hover:border-brass/50 hover:text-bone'
              }`}
            >
              {t.works.filterAll}
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] border px-4 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  activeCategory === cat
                    ? 'border-bone bg-bone text-forest-deep'
                    : 'border-border-moss bg-forest-card/50 text-sage hover:border-brass/50 hover:text-bone'
                }`}
              >
                {t.works.categories[cat]}
              </button>
            ))}
          </div>
        )}

        {/* Asymmetric 12-Column Herbarium Spread (1-col mobile) */}
        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10 md:gap-y-18 lg:gap-x-14">
          {displayedWorks.map((work, index) => {
            const plateNum = getPlateIndexLabel(work, index);
            const eagerLoad = index < 2;
            const spanClass = getEditorialSpanClass(index);

            return (
              <motion.article
                key={work.id}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: prefersReduced ? 0.05 : 0.7,
                  delay: prefersReduced ? 0 : (index % 2) * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className={`group ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={(e) => openLightbox(index, e.currentTarget)}
                  aria-label={`${work.title[locale]}, ${t.works.inspectHint}`}
                  className="block w-full text-left focus-visible:outline-brass"
                >
                  {/* Archival Hairline Plate Frame */}
                  <div className="relative overflow-hidden border border-border-moss/90 bg-forest-card p-2.5 transition-colors duration-500 group-hover:border-brass/55 sm:p-3.5">
                    {/* Corner Specimen Index */}
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-sage uppercase">
                      <span>{plateNum}</span>
                      <span>{t.works.categories[work.category]}</span>
                    </div>

                    {/* Un-cropped Portrait Aspect Container (0 CLS, true ink tones preserved) */}
                    <motion.div
                      initial={
                        prefersReduced
                          ? { clipPath: 'inset(0% 0% 0% 0%)' }
                          : { clipPath: 'inset(6% 0% 0% 0%)' }
                      }
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: prefersReduced ? 0.05 : 0.78,
                        ease: EASE_EDITORIAL,
                      }}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-bark-espresso"
                    >
                      <img
                        src={work.image}
                        alt={work.alt[locale]}
                        loading={eagerLoad ? 'eager' : 'lazy'}
                        fetchPriority={eagerLoad ? 'high' : 'auto'}
                        decoding="async"
                        style={{
                          objectPosition: work.objectPosition ?? '50% 50%',
                          transform: work.cropScale
                            ? `scale(${work.cropScale})`
                            : undefined,
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                      {/* Gentle edge vignette only — keeps true ink/skin tones untouched */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(19,27,22,0.32)]"
                      />
                    </motion.div>
                  </div>

                  {/* Archival Caption Strip */}
                  <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
                    <div>
                      <h3 className="font-serif text-2xl font-light text-bone transition-colors duration-300 group-hover:text-vellum sm:text-[1.7rem]">
                        {work.title[locale]}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-sage uppercase">
                        {work.placement[locale]}
                      </p>
                      {work.technique && (
                        <p className="mt-1 text-xs font-light text-muted">
                          {work.technique[locale]}
                        </p>
                      )}
                    </div>
                    <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border-moss/80 text-sage transition-colors duration-300 group-hover:border-brass/60 group-hover:text-bone">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Accessible Specimen Lightbox Modal */}
      <SpecimenLightbox
        works={displayedWorks}
        currentIndex={lightboxIndex}
        locale={locale}
        t={t}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}

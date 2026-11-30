import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { TattooWork } from '../data/works';
import type { Dictionary, Locale } from '../config/siteConfig';

interface SpecimenLightboxProps {
  works: TattooWork[];
  currentIndex: number | null;
  locale: Locale;
  t: Dictionary;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function SpecimenLightbox({
  works,
  currentIndex,
  locale,
  t,
  onClose,
  onNavigate,
}: SpecimenLightboxProps) {
  const isOpen = currentIndex !== null && works[currentIndex] !== undefined;
  const work = isOpen ? works[currentIndex] : null;
  const prefersReduced = useReducedMotion();

  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (currentIndex === null || works.length <= 1) return;
    setZoomed(false);
    onNavigate((currentIndex - 1 + works.length) % works.length);
  }, [currentIndex, works.length, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex === null || works.length <= 1) return;
    setZoomed(false);
    onNavigate((currentIndex + 1) % works.length);
  }, [currentIndex, works.length, onNavigate]);

  // Reset zoom on index change
  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  // Lock body scroll cleanly without layout shift + focus trap + keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Move initial focus inside dialog
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && work && currentIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={work.title[locale]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.24 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/94 p-3 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden border border-border-bark bg-bark-espresso shadow-2xl lg:flex-row"
          >
            {/* Top Bar Controls (Mobile & Desktop Overlay) */}
            <div className="flex items-center justify-between border-b border-border-bark/80 px-4 py-2.5 lg:hidden">
              <span className="font-mono text-[11px] tracking-[0.16em] text-sage uppercase">
                № {String(currentIndex + 1).padStart(2, '0')} {t.works.lightbox.ofWord}{' '}
                {String(works.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? t.works.lightbox.zoomOut : t.works.lightbox.zoomIn}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-bone/85 hover:text-bone"
                >
                  {zoomed ? (
                    <ZoomOut className="h-4.5 w-4.5" strokeWidth={1.5} />
                  ) : (
                    <ZoomIn className="h-4.5 w-4.5" strokeWidth={1.5} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.works.lightbox.close}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-bone/85 hover:text-bone"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-forest-deep/85 p-3 sm:p-5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? t.works.lightbox.zoomOut : t.works.lightbox.zoomIn}
                className={`relative block overflow-hidden focus-visible:outline-brass ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={work.image}
                  alt={work.alt[locale]}
                  className={`max-h-[58svh] w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:max-h-[82svh] ${
                    zoomed ? 'scale-150 sm:scale-175' : 'scale-100'
                  }`}
                />
              </button>

              {/* Prev / Next Arrows */}
              {works.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={t.works.lightbox.prev}
                    className="absolute top-1/2 left-2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center border border-border-moss/80 bg-forest-deep/80 text-bone transition-colors hover:border-brass/60 hover:bg-forest-card sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={t.works.lightbox.next}
                    className="absolute top-1/2 right-2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center border border-border-moss/80 bg-forest-deep/80 text-bone transition-colors hover:border-brass/60 hover:bg-forest-card sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Archival Curator Metadata Sidebar */}
            <div className="flex shrink-0 flex-col justify-between border-t border-border-bark/80 bg-bark-espresso p-5 lg:w-80 lg:border-t-0 lg:border-l lg:p-7">
              <div>
                {/* Desktop Top Row */}
                <div className="mb-6 hidden items-center justify-between lg:flex">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-sage uppercase">
                    № {String(currentIndex + 1).padStart(2, '0')} {t.works.lightbox.ofWord}{' '}
                    {String(works.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      aria-label={
                        zoomed ? t.works.lightbox.zoomOut : t.works.lightbox.zoomIn
                      }
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-muted transition-colors hover:text-bone"
                    >
                      {zoomed ? (
                        <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </button>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={onClose}
                      aria-label={t.works.lightbox.close}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-muted transition-colors hover:text-bone"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <p className="font-mono text-[10px] tracking-[0.16em] text-brass uppercase">
                  {t.works.categories[work.category]}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-bone sm:text-3xl">
                  {work.title[locale]}
                </h3>

                {work.note && (
                  <p className="mt-3 text-sm leading-relaxed font-light text-muted">
                    {work.note[locale]}
                  </p>
                )}

                <dl className="mt-5 space-y-3 border-t border-border-bark pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-sage uppercase">
                      {t.works.lightbox.placementLabel}
                    </dt>
                    <dd className="text-right text-bone/90">{work.placement[locale]}</dd>
                  </div>
                  {work.technique && (
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-sage uppercase">
                        {t.works.lightbox.techniqueLabel}
                      </dt>
                      <dd className="text-right text-bone/90">
                        {work.technique[locale]}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6 border-t border-border-bark pt-4">
                <a
                  href="#booking"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] w-full items-center justify-center border border-bone/30 bg-bone px-5 font-mono text-[11px] tracking-[0.15em] text-forest-deep uppercase transition-colors hover:bg-vellum"
                >
                  {t.hero.ctaBook}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COPY } from '../config/siteConfig';
import type { TattooWork } from '../data/works';
import { useNavigate } from '../router';
import { trackGoal } from '../utils/analytics';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface SpecimenLightboxProps {
  works: TattooWork[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onBookSimilar?: (work: TattooWork) => void;
}

/**
 * Museum darkroom full-screen archival specimen viewer.
 * Zero filters on the tattoo photograph; crisp archival metadata bar below.
 */
export function SpecimenLightbox({
  works,
  currentIndex,
  onClose,
  onNavigate,
  onBookSimilar,
}: SpecimenLightboxProps) {
  const isOpen = currentIndex !== null && works[currentIndex] !== undefined;
  const work = isOpen ? works[currentIndex] : null;
  const prefersReduced = useReducedMotion() ?? false;
  const navigate = useNavigate();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (currentIndex === null || works.length <= 1) return;
    onNavigate((currentIndex - 1 + works.length) % works.length);
  }, [currentIndex, works.length, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex === null || works.length <= 1) return;
    onNavigate((currentIndex + 1) % works.length);
  }, [currentIndex, works.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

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
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const handleBookSimilar = () => {
    if (!work) return;
    onClose();
    if (onBookSimilar) {
      onBookSimilar(work);
    } else {
      trackGoal('book_similar_from_lightbox', { work: work.id });
      navigate('/#booking');
    }
  };

  const folioNumber = currentIndex !== null ? String(currentIndex + 1).padStart(2, '0') : '';

  return (
    <AnimatePresence>
      {isOpen && work && currentIndex !== null && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.18, ease: EASE_OUT }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[70] flex h-[100dvh] flex-col justify-between overscroll-contain bg-forest-deep/97 backdrop-blur-md"
        >
          {/* Darkroom Top Bar */}
          <div className="flex shrink-0 items-center justify-between px-4 pt-[calc(0.75rem+env(safe-area-inset-top,0px))] pb-2 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg leading-none text-brass tabular-nums">
                {folioNumber}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-brass/35" />
              <span className="text-xs tracking-[0.08em] text-muted tabular-nums">
                {currentIndex + 1} {COPY.works.lightbox.ofWord} {works.length}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label={COPY.works.lightbox.close}
              className="inline-flex h-11 w-11 items-center justify-center border border-brass/35 bg-forest-deep/85 text-bone/90 transition-[border-color,background-color,color,transform] duration-150 hover:border-brass hover:bg-forest-card hover:text-bone active:scale-[0.94]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Center Photo Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-2 sm:px-16">
            {works.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label={COPY.works.lightbox.prev}
                  className="absolute top-1/2 left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brass/30 bg-forest-deep/80 text-bone/90 transition-[border-color,background-color,color,transform] duration-150 hover:border-brass hover:bg-forest-card hover:text-bone active:scale-[0.94] sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label={COPY.works.lightbox.next}
                  className="absolute top-1/2 right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brass/30 bg-forest-deep/80 text-bone/90 transition-[border-color,background-color,color,transform] duration-150 hover:border-brass hover:bg-forest-card hover:text-bone active:scale-[0.94] sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </>
            )}

            <m.img
              key={work.id}
              src={work.image}
              alt={work.alt}
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: prefersReduced ? 0.05 : 0.2, ease: EASE_OUT }}
              className="h-auto max-h-full w-auto max-w-full object-contain select-none"
            />
          </div>

          {/* Quiet Bottom Archival Specimen Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="shrink-0 border-t border-brass/25 bg-bark-espresso/95 px-4 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] sm:px-8"
          >
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="hidden font-display text-xl text-brass/80 tabular-nums sm:inline">
                    {folioNumber}
                  </span>
                  <h2 className="font-display text-xl leading-tight font-normal text-bone sm:text-2xl">
                    {work.title}
                  </h2>
                  {work.healed === true && (
                    <span className="inline-flex shrink-0 items-center border border-brass/40 bg-forest-card/80 px-2 py-0.5 text-[11px] tracking-[0.06em] text-brass uppercase">
                      {COPY.works.lightbox.healedBadge}
                    </span>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted">
                  <span>{work.placement}</span>
                  {work.technique && (
                    <>
                      <span aria-hidden="true" className="h-2.5 w-px bg-brass/35" />
                      <span>{work.technique}</span>
                    </>
                  )}
                  {work.approxSize && (
                    <>
                      <span aria-hidden="true" className="h-2.5 w-px bg-brass/35" />
                      <span className="tabular-nums">{work.approxSize}</span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookSimilar}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center border border-brass/80 bg-brass/15 px-5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/25 active:scale-[0.97] sm:w-auto"
              >
                {COPY.works.lightbox.bookSimilar}
              </button>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

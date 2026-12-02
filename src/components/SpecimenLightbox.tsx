import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { TattooWork } from '../data/works';
import { COPY } from '../config/siteConfig';

interface SpecimenLightboxProps {
  works: TattooWork[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function SpecimenLightbox({
  works,
  currentIndex,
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

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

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
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/94 p-3 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <m.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.26, ease: [0.23, 1, 0.32, 1] }}
            className="engraved-frame relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden bg-bark-espresso shadow-[0_28px_70px_rgba(0,0,0,0.6)] lg:flex-row"
          >
            {/* Mobile Top Controls */}
            <div className="flex items-center justify-between border-b border-border-bark/80 px-4 py-2 lg:hidden">
              <span className="text-xs tracking-[0.06em] text-muted tabular-nums">
                {currentIndex + 1} {COPY.works.lightbox.ofWord} {works.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? COPY.works.lightbox.zoomOut : COPY.works.lightbox.zoomIn}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-bone/85 active:scale-[0.95]"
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
                  aria-label={COPY.works.lightbox.close}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-bone/85 active:scale-[0.95]"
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
                aria-label={zoomed ? COPY.works.lightbox.zoomOut : COPY.works.lightbox.zoomIn}
                className={`relative block overflow-hidden ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={work.image}
                  alt={work.alt}
                  width={work.width ?? 760}
                  height={work.height ?? 1013}
                  className={`max-h-[58dvh] w-auto object-contain transition-transform duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] lg:max-h-[82dvh] ${
                    zoomed ? 'scale-150 sm:scale-175' : 'scale-100'
                  }`}
                />
              </button>

              {works.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={COPY.works.lightbox.prev}
                    className="absolute top-1/2 left-2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center border border-brass/30 bg-forest-deep/85 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/75 hover:bg-forest-card active:scale-[0.95] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={COPY.works.lightbox.next}
                    className="absolute top-1/2 right-2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center border border-brass/30 bg-forest-deep/85 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/75 hover:bg-forest-card active:scale-[0.95] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Quiet Metadata Sidebar */}
            <div className="flex shrink-0 flex-col justify-between border-t border-border-bark/80 bg-bark-espresso p-5 lg:w-76 lg:border-t-0 lg:border-l lg:p-7">
              <div>
                <div className="mb-6 hidden items-center justify-between lg:flex">
                  <span className="text-xs tracking-[0.06em] text-muted tabular-nums">
                    {currentIndex + 1} {COPY.works.lightbox.ofWord} {works.length}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      aria-label={
                        zoomed ? COPY.works.lightbox.zoomOut : COPY.works.lightbox.zoomIn
                      }
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-muted transition-colors hover:text-bone active:scale-[0.95]"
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
                      aria-label={COPY.works.lightbox.close}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-muted transition-colors hover:text-bone active:scale-[0.95]"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-3xl font-normal text-bone">
                  {work.title}
                </h3>

                {work.note && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {work.note}
                  </p>
                )}

                <dl className="mt-5 space-y-2.5 border-t border-border-bark pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-sage">{COPY.works.lightbox.placementLabel}</dt>
                    <dd className="text-right text-bone/90">{work.placement}</dd>
                  </div>
                  {work.technique && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-sage">{COPY.works.lightbox.techniqueLabel}</dt>
                      <dd className="text-right text-bone/90">{work.technique}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6 border-t border-border-bark pt-4">
                <a
                  href="#booking"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] w-full items-center justify-center border border-bone/30 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.97]"
                >
                  {COPY.works.lightbox.ctaBook}
                </a>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

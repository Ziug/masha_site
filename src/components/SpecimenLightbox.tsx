import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TattooWork } from '../data/works';
import { COPY } from '../config/siteConfig';

interface SpecimenLightboxProps {
  works: TattooWork[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/**
 * Pure, borderless full-screen image viewer.
 * Shows only the photograph strictly constrained to fit within the viewport
 * (max-w-[94vw] max-h-[92dvh] object-contain) so even 4K+ images never overflow.
 */
export function SpecimenLightbox({
  works,
  currentIndex,
  onClose,
  onNavigate,
}: SpecimenLightboxProps) {
  const isOpen = currentIndex !== null && works[currentIndex] !== undefined;
  const work = isOpen ? works[currentIndex] : null;
  const prefersReduced = useReducedMotion();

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
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

  return (
    <AnimatePresence>
      {isOpen && work && currentIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.18 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-3 backdrop-blur-xs sm:p-6"
        >
          {/* Minimal Floating Close Button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={COPY.works.lightbox.close}
            className="fixed top-[calc(0.75rem+env(safe-area-inset-top,0px))] right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-bone/90 transition-[background-color,color,transform] duration-150 hover:bg-black/80 hover:text-bone active:scale-[0.94] sm:top-5 sm:right-5"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>

          {/* Subtle Floating Prev / Next Controls */}
          {works.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={COPY.works.lightbox.prev}
                className="fixed top-1/2 left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-bone/85 transition-[background-color,color,transform] duration-150 hover:bg-black/80 hover:text-bone active:scale-[0.94] sm:left-5"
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
                className="fixed top-1/2 right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-bone/85 transition-[background-color,color,transform] duration-150 hover:bg-black/80 hover:text-bone active:scale-[0.94] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </>
          )}

          {/* Pure Borderless Image Constrained to Viewport */}
          <motion.img
            key={work.id}
            src={work.image}
            alt={work.alt}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[92dvh] max-w-[94vw] h-auto w-auto object-contain select-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

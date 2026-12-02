import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface BotanicalDriftProps {
  src: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  /** Vertical scroll parallax range in pixels (e.g. 28 moves from -28 to +28) */
  parallax?: number;
  /** Stem anchor point for natural breeze rotation */
  origin?: string;
  /** Alternate sway cycle for asynchronous botanical motion */
  variant?: 'slow' | 'alt';
  /** Subtle pointer lean on desktop hover-capable devices */
  enablePointerLean?: boolean;
  eager?: boolean;
}

export function BotanicalDrift({
  src,
  width,
  height,
  className = '',
  imgClassName = '',
  parallax = 26,
  origin = 'bottom left',
  variant = 'slow',
  enablePointerLean = false,
  eager = false,
}: BotanicalDriftProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [lean, setLean] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-parallax, parallax]
  );

  useEffect(() => {
    if (!enablePointerLean || prefersReduced) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setLean({ x: nx * 6, y: ny * 4 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [enablePointerLean, prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <m.div
        style={{ y }}
        animate={
          enablePointerLean && !prefersReduced
            ? { x: lean.x, rotate: lean.x * 0.14 }
            : undefined
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{ transformOrigin: origin, maxWidth: '100%' }}
          className={`${
            variant === 'slow' ? 'flora-sway-slow' : 'flora-sway-alt'
          } block h-auto w-full max-w-full object-contain ${imgClassName}`}
        />
      </m.div>
    </div>
  );
}

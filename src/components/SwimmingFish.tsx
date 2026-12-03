import { useEffect, useRef, useState } from 'react';
import fishBone from '../assets/logo-fish-bone.webp';

export interface SwimmingFishProps {
  /** Called only when docking state flips (at most twice per scroll pass — zero 60fps re-renders) */
  onDockedChange?: (docked: boolean) => void;
}

interface AnchorMetrics {
  /** Hero fish center X in viewport coords (unchanged by vertical scroll) */
  heroCenterX: number;
  /** Hero fish center Y in document coords (viewport Y = heroDocCenterY - scrollY) */
  heroDocCenterY: number;
  /** Hero fish rendered width in px */
  heroWidth: number;
  /** Fixed navbar fish target center X in viewport coords */
  navCenterX: number;
  /** Fixed navbar fish target center Y in viewport coords */
  navCenterY: number;
  /** Fixed navbar fish rendered width in px */
  navWidth: number;
  /** Scroll distance (px) over which the fish completes its swim into the navbar */
  scrollRange: number;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function cubicBezier(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

function cubicBezierDeriv(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return 3 * mt * mt * (p1 - p0) + 6 * mt * t * (p2 - p1) + 3 * t * t * (p3 - p2);
}

/**
 * Living GPU-composited linocut fish that rests gently inside the Hero's pointed gothic arch
 * at scrollY = 0 and organically swims along a curved S-arc into the top navbar as you scroll down.
 *
 * - Pure transform/opacity in a damped RAF loop (zero React re-renders during scroll)
 * - 3D banking turn (`rotateY`) so the fish turns head-first into its swim trajectory,
 *   swishes its body smoothly along the curve, and banks gracefully back upright to dock in the header
 * - Automatically pauses RAF when docked past the hero or when the tab is hidden
 * - Respects `prefers-reduced-motion: reduce` (static hero fish + calm navbar fade)
 */
export function SwimmingFish({ onDockedChange }: SwimmingFishProps) {
  const fishWrapRef = useRef<HTMLDivElement | null>(null);
  const fishImgRef = useRef<HTMLImageElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const setRevealVar = (val: number) => {
      root.style.setProperty('--nav-fish-reveal', val.toFixed(4));
    };

    // Reduced-motion path: no swimming flight; keep static hero fish & calmly reveal navbar fish once scrolled
    if (reducedQuery.matches) {
      setActive(false);
      let lastDocked: boolean | null = null;

      const updateReduced = () => {
        const threshold = Math.min(360, window.innerHeight * 0.42);
        const docked = window.scrollY > threshold;
        setRevealVar(docked ? 1 : 0);
        if (docked !== lastDocked) {
          lastDocked = docked;
          onDockedChange?.(docked);
        }
      };

      updateReduced();
      window.addEventListener('scroll', updateReduced, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateReduced);
        setRevealVar(1);
        onDockedChange?.(true);
      };
    }

    setActive(true);
    let metrics: AnchorMetrics | null = null;
    let rafId = 0;
    let running = false;
    let lastDocked: boolean | null = null;
    let currentT = 0;
    let targetT = 0;
    let initialized = false;

    const measure = (): AnchorMetrics | null => {
      const heroEl = document.getElementById('hero-fish-anchor');
      const navEl = document.getElementById('nav-fish-slot');
      if (!heroEl || !navEl) return null;

      const heroRect = heroEl.getBoundingClientRect();
      const navRect = navEl.getBoundingClientRect();
      if (heroRect.width < 10 || navRect.width < 10) return null;

      const heroDocCenterY = heroRect.top + window.scrollY + heroRect.height * 0.5;
      const scrollRange = Math.max(260, Math.min(540, window.innerHeight * 0.6));

      return {
        heroCenterX: heroRect.left + heroRect.width * 0.5,
        heroDocCenterY,
        heroWidth: heroRect.width,
        navCenterX: navRect.left + navRect.width * 0.5,
        navCenterY: navRect.top + navRect.height * 0.5,
        navWidth: navRect.width,
        scrollRange,
      };
    };

    const syncTarget = () => {
      if (!metrics) return;
      targetT = clamp01(window.scrollY / metrics.scrollRange);
    };

    const applyFrame = (nowMs: number) => {
      const wrap = fishWrapRef.current;
      const img = fishImgRef.current;
      if (!wrap || !img || !metrics) return;

      const heroEl = document.getElementById('hero-fish-anchor');
      if (heroEl && heroEl.style.opacity !== '0') {
        heroEl.style.opacity = '0';
      }

      const t = currentT;
      const isDocked = t >= 0.992 && targetT >= 0.992;

      if (isDocked !== lastDocked) {
        lastDocked = isDocked;
        onDockedChange?.(isDocked);
      }

      // Slide "Маша" rightward cleanly as the fish approaches the navbar slot
      const navReveal = smoothstep(0.54, 0.97, t);
      setRevealVar(isDocked ? 1 : navReveal);

      if (isDocked) {
        wrap.style.opacity = '0';
        return;
      }

      wrap.style.opacity = '1';

      // Smooth S-curve trajectory from Hero arch -> sweeping mid-air swim -> top-left navbar slot
      const u = smoothstep(0, 1, t);
      const scrollLift = Math.min(window.scrollY, metrics.scrollRange) * 0.28;
      const p0x = metrics.heroCenterX;
      const p0y = metrics.heroDocCenterY - scrollLift * (1 - u);
      const p3x = metrics.navCenterX;
      const p3y = metrics.navCenterY;

      const dx = p3x - p0x;
      const dy = p3y - p0y;
      const isDesktop = window.innerWidth >= 1024;

      // Control points shape a graceful upward-arcing swim curve instead of a stiff straight diagonal
      const p1x = p0x + dx * (isDesktop ? 0.22 : 0.14);
      const p1y = p0y + dy * (isDesktop ? 0.58 : 0.52) - (isDesktop ? 42 : 24);
      const p2x = p3x - dx * (isDesktop ? 0.34 : 0.28);
      const p2y = p3y + (isDesktop ? 44 : 32);

      const baseX = cubicBezier(p0x, p1x, p2x, p3x, u);
      const baseY = cubicBezier(p0y, p1y, p2y, p3y, u);

      // Curve tangent for natural swim heading + perpendicular S-weave
      const vx = cubicBezierDeriv(p0x, p1x, p2x, p3x, u);
      const vy = cubicBezierDeriv(p0y, p1y, p2y, p3y, u);
      const speed = Math.hypot(vx, vy) || 1;
      const nx = -vy / speed;
      const ny = vx / speed;

      const timeSec = nowMs * 0.001;
      const flightEnvelope = Math.sin(u * Math.PI); // 0 at start & end, 1 mid-swim

      // Idle living underwater float while resting in the Hero arch (fades smoothly to 0 as it swims)
      const idleWeight = 1 - smoothstep(0, 0.22, t);
      const idleY = Math.sin(timeSec * 1.35) * 4.5 * idleWeight;
      const idleX = Math.cos(timeSec * 0.85) * 2.5 * idleWeight;
      const idleTilt = Math.sin(timeSec * 1.15 - 0.5) * 2.1 * idleWeight;

      // Active swimming sinusoidal S-wave perpendicular to the curve
      const swimPhase = u * Math.PI * 3.1 + timeSec * 2.2;
      const weaveAmp = (isDesktop ? 14 : 9) * flightEnvelope;
      const weaveOffset = Math.sin(swimPhase) * weaveAmp;

      const x = baseX + nx * weaveOffset + idleX;
      const y = baseY + ny * weaveOffset + idleY;

      // Scale smoothly from full Hero specimen size down to exact navbar emblem width (58px)
      const scaleEase = smoothstep(0.04, 0.96, t);
      const baseScale = metrics.heroWidth / metrics.navWidth;
      const currentWidth = metrics.navWidth * (baseScale + (1 - baseScale) * scaleEase);
      const scale = currentWidth / metrics.heroWidth;

      // 3D graceful fish turn:
      // - Rests right-facing in Hero arch (rotateY = 0deg)
      // - Banks smoothly around to face left-upward while swimming toward the navbar (rotateY = 180deg)
      // - Banks cleanly back right-facing as it settles into the navbar next to "Маша" (rotateY = 360deg)
      const turnOut = smoothstep(0.03, 0.22, t);
      const turnIn = smoothstep(0.76, 0.97, t);
      const rotateY = (turnOut + turnIn) * 180;

      // Nose pitch aligned smoothly with upward swim angle, plus subtle tail-swish rock
      const pitchEnvelope = Math.sin(clamp01((t - 0.08) / 0.82) * Math.PI);
      const rawSlopeAngle = (Math.atan2(vy, Math.abs(vx) + 120) * 180) / Math.PI;
      const clampedPitch = Math.max(-28, Math.min(20, rawSlopeAngle));
      const swishRock = Math.cos(swimPhase) * 4.5 * flightEnvelope;
      // When flipped via rotateY (~180deg), local Z rotation mirrors visually, so adjust sign cleanly
      const flipSign = Math.cos((rotateY * Math.PI) / 180) >= 0 ? 1 : -1;
      const rotateZ = idleTilt + (clampedPitch * pitchEnvelope + swishRock) * flipSign;

      // Subtle living body undulation (tail-flex compression/stretch during swim & idle breathing)
      const tailUndulate =
        1 +
        Math.sin(swimPhase * 1.5) * 0.045 * flightEnvelope +
        Math.sin(timeSec * 2.2) * 0.015 * idleWeight;
      const tailSkew = Math.sin(swimPhase) * 3.8 * flightEnvelope;

      wrap.style.width = `${metrics.heroWidth}px`;
      wrap.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate3d(-50%, -50%, 0) scale(${scale.toFixed(4)})`;
      img.style.transform = `perspective(720px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scaleX(${tailUndulate.toFixed(4)}) skewY(${tailSkew.toFixed(2)}deg)`;
    };

    const tick = (nowMs: number) => {
      if (!running) return;

      if (document.hidden) {
        running = false;
        return;
      }

      if (!metrics) {
        metrics = measure();
      }

      if (metrics) {
        syncTarget();
        if (!initialized) {
          currentT = targetT;
          initialized = true;
        } else {
          // Silky damped inertia so stepped mouse-wheel scrolling feels like fluid water
          const diff = targetT - currentT;
          currentT = Math.abs(diff) < 0.0006 ? targetT : currentT + diff * 0.14;
        }
        applyFrame(nowMs);

        // Pause RAF automatically once fully docked and settled (0% idle CPU while browsing gallery/booking)
        if (currentT >= 0.992 && targetT >= 0.992 && Math.abs(targetT - currentT) < 0.0006) {
          running = false;
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (running || document.hidden) return;
      running = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      syncTarget();
      startLoop();
    };

    const onResize = () => {
      metrics = measure();
      syncTarget();
      startLoop();
    };

    const onVisibility = () => {
      if (!document.hidden) {
        metrics = measure();
        syncTarget();
        startLoop();
      }
    };

    // Initial measurement after layout settles
    metrics = measure();
    syncTarget();
    currentT = targetT;
    initialized = Boolean(metrics);
    if (metrics) {
      applyFrame(performance.now());
    }
    startLoop();

    // Re-measure once fonts/layout finish so anchor coords are exact
    const settleTimer = window.setTimeout(() => {
      metrics = measure();
      syncTarget();
      startLoop();
    }, 180);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      const heroEl = document.getElementById('hero-fish-anchor');
      if (heroEl) heroEl.style.opacity = '';
      setRevealVar(1);
      onDockedChange?.(true);
    };
  }, [onDockedChange]);

  if (!active) return null;

  return (
    <div
      ref={fishWrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[55] select-none will-change-transform"
      style={{ opacity: 0 }}
    >
      <img
        ref={fishImgRef}
        src={fishBone}
        alt=""
        width={58}
        height={28}
        draggable={false}
        className="block h-auto w-full object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.68)] will-change-transform"
      />
    </div>
  );
}

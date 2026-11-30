import { useEffect, useRef } from 'react';

export interface BotanicStep {
  id: string;
  label: string;
}

interface BotanicStepBarProps {
  steps: readonly BotanicStep[];
  currentStep: number;
  onStepSelect: (index: number) => void;
}

interface LeafSpec {
  t: number;
  side: 1 | -1;
  size: number;
  angleOffset: number;
  shade: string;
  hasBud: boolean;
}

interface TendrilSpec {
  t: number;
  side: 1 | -1;
  turns: number;
  radius: number;
}

// Deterministic organic botanical nodes avoiding the 3 step circles (t ≈ 0, 0.5, 1)
const LEAVES: LeafSpec[] = [
  { t: 0.08, side: -1, size: 7.5, angleOffset: -0.58, shade: '#4D6143', hasBud: false },
  { t: 0.13, side: 1, size: 8.5, angleOffset: 0.54, shade: '#5B6E4E', hasBud: true },
  { t: 0.19, side: -1, size: 9.2, angleOffset: -0.62, shade: '#556949', hasBud: false },
  { t: 0.25, side: 1, size: 8.0, angleOffset: 0.5, shade: '#667B57', hasBud: false },
  { t: 0.31, side: -1, size: 9.8, angleOffset: -0.55, shade: '#4E6244', hasBud: true },
  { t: 0.37, side: 1, size: 8.6, angleOffset: 0.6, shade: '#5E7251', hasBud: false },
  { t: 0.42, side: -1, size: 7.4, angleOffset: -0.52, shade: '#6A805A', hasBud: false },
  { t: 0.58, side: 1, size: 7.8, angleOffset: 0.56, shade: '#526647', hasBud: false },
  { t: 0.64, side: -1, size: 9.4, angleOffset: -0.6, shade: '#5F7452', hasBud: true },
  { t: 0.7, side: 1, size: 8.8, angleOffset: 0.52, shade: '#4C6042', hasBud: false },
  { t: 0.76, side: -1, size: 8.4, angleOffset: -0.56, shade: '#677C58', hasBud: false },
  { t: 0.82, side: 1, size: 9.6, angleOffset: 0.58, shade: '#576B4B', hasBud: true },
  { t: 0.88, side: -1, size: 7.8, angleOffset: -0.5, shade: '#637855', hasBud: false },
  { t: 0.93, side: 1, size: 7.0, angleOffset: 0.48, shade: '#6E845E', hasBud: false },
];

const TENDRILS: TendrilSpec[] = [
  { t: 0.16, side: 1, turns: 1.55, radius: 5.5 },
  { t: 0.28, side: -1, turns: 1.7, radius: 6.2 },
  { t: 0.4, side: 1, turns: 1.4, radius: 5.0 },
  { t: 0.62, side: -1, turns: 1.65, radius: 6.0 },
  { t: 0.74, side: 1, turns: 1.55, radius: 5.6 },
  { t: 0.86, side: -1, turns: 1.45, radius: 5.0 },
];

function easeOutCubic(x: number) {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function vinePoint(t: number, width: number, midY: number) {
  const x = t * width;
  const y =
    midY +
    Math.sin(t * Math.PI * 3.0) * 4.4 +
    Math.sin(t * Math.PI * 6.2 + 0.6) * 1.4;
  return { x, y };
}

function vineAngle(t: number, width: number, midY: number) {
  const dt = 0.004;
  const a = vinePoint(Math.max(0, t - dt), width, midY);
  const b = vinePoint(Math.min(1, t + dt), width, midY);
  return Math.atan2(b.y - a.y, b.x - a.x);
}

function drawProceduralLiana(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  breezePhase: number
) {
  ctx.clearRect(0, 0, width, height);
  if (width < 20) return;

  const midY = height * 0.5;
  const samples = 96;

  // 1. Subtle dormant guide stem
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const pt = vinePoint(t, width, midY);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.strokeStyle = 'rgba(181, 149, 99, 0.17)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  if (progress <= 0.005) return;

  // 2. Secondary curling brass vine intertwined around primary stem
  ctx.save();
  ctx.beginPath();
  const maxStep = Math.max(2, Math.floor(samples * progress));
  for (let i = 0; i <= maxStep; i++) {
    const t = Math.min(progress, i / samples);
    const pt = vinePoint(t, width, midY);
    const wrap = Math.sin(t * Math.PI * 11 + 0.4) * 3.1;
    const x = pt.x;
    const y = pt.y + wrap;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(181, 149, 99, 0.48)';
  ctx.lineWidth = 0.85;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // 3. Primary tapering woody-moss liana stem
  const segs = Math.max(4, Math.floor(72 * progress));
  for (let i = 0; i < segs; i++) {
    const t0 = (i / segs) * progress;
    const t1 = ((i + 1) / segs) * progress;
    const p0 = vinePoint(t0, width, midY);
    const p1 = vinePoint(t1, width, midY);

    // Organic taper: thicker woody base -> tender growing tip
    const tipFactor = 1 - t0 / Math.max(progress, 0.01);
    const lineW = 0.95 + tipFactor * 1.35;

    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.strokeStyle = i > segs * 0.72 ? '#7A9165' : '#9E8558';
    ctx.lineWidth = lineW;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // 4. Procedural curling tendrils (усики лианы)
  for (const tendril of TENDRILS) {
    if (progress <= tendril.t) continue;
    const grow = easeOutCubic((progress - tendril.t) / 0.13);
    if (grow <= 0.02) continue;

    const base = vinePoint(tendril.t, width, midY);
    const baseAngle = vineAngle(tendril.t, width, midY);
    const sway = Math.sin(breezePhase + tendril.t * 9) * 0.04;

    ctx.save();
    ctx.translate(base.x, base.y);
    ctx.rotate(baseAngle + tendril.side * 0.85 + sway);
    ctx.beginPath();
    ctx.moveTo(0, 0);

    const spiralPts = 22;
    const maxS = Math.max(2, Math.floor(spiralPts * grow));
    for (let i = 1; i <= maxS; i++) {
      const u = i / spiralPts;
      const theta = u * Math.PI * 2 * tendril.turns * tendril.side;
      const r = tendril.radius * (1 - u * 0.45) * u;
      const sx = u * 7.5 + Math.cos(theta) * r;
      const sy = tendril.side * (u * 5.5) + Math.sin(theta) * r;
      ctx.lineTo(sx, sy);
    }

    ctx.strokeStyle = 'rgba(181, 149, 99, 0.58)';
    ctx.lineWidth = 0.8;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // 5. Procedural unfurling botanical leaves & tiny dried-burgundy buds
  for (const leaf of LEAVES) {
    if (progress <= leaf.t) continue;
    const bloom = easeOutCubic((progress - leaf.t) / 0.12);
    if (bloom <= 0.02) continue;

    const base = vinePoint(leaf.t, width, midY);
    const stemAngle = vineAngle(leaf.t, width, midY);
    const sway = Math.sin(breezePhase + leaf.t * 11) * 0.055;
    // Unfurl outward from folded against the stem
    const angle = stemAngle + leaf.angleOffset * (0.28 + 0.72 * bloom) + sway;
    const len = leaf.size * (0.3 + 0.7 * bloom);
    const wid = len * 0.46;

    ctx.save();
    ctx.translate(base.x, base.y);
    ctx.rotate(angle);

    // Leaf petiole + pointed botanical blade
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.42, -wid, len, 0);
    ctx.quadraticCurveTo(len * 0.42, wid, 0, 0);
    ctx.closePath();

    ctx.fillStyle = leaf.shade;
    ctx.globalAlpha = 0.88 * bloom;
    ctx.fill();

    ctx.strokeStyle = 'rgba(181, 149, 99, 0.62)';
    ctx.lineWidth = 0.75;
    ctx.stroke();

    // Fine central vein
    ctx.beginPath();
    ctx.moveTo(len * 0.12, 0);
    ctx.lineTo(len * 0.78, 0);
    ctx.strokeStyle = 'rgba(232, 224, 210, 0.34)';
    ctx.lineWidth = 0.55;
    ctx.stroke();

    ctx.restore();

    // Tiny dried-burgundy / brass axil bud
    if (leaf.hasBud && bloom > 0.55) {
      const budBloom = easeOutCubic((bloom - 0.55) / 0.45);
      ctx.save();
      ctx.translate(base.x, base.y);
      ctx.rotate(stemAngle + leaf.side * 1.15);
      ctx.beginPath();
      ctx.ellipse(3.6 * budBloom, 0, 2.2 * budBloom, 1.3 * budBloom, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#8E3E4A';
      ctx.globalAlpha = 0.9 * budBloom;
      ctx.fill();
      ctx.strokeStyle = 'rgba(181, 149, 99, 0.55)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.restore();
    }
  }
}

export function BotanicStepBar({
  steps,
  currentStep,
  onStepSelect,
}: BotanicStepBarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Target progress: step 0 already has a small living sprout (0.14), step 1 -> 0.54, step 2 -> 1.0
  const targetRef = useRef(currentStep === 0 ? 0.14 : currentStep === 1 ? 0.54 : 1);
  const currentRef = useRef(targetRef.current);

  useEffect(() => {
    targetRef.current = currentStep === 0 ? 0.14 : currentStep === 1 ? 0.54 : 1;
  }, [currentStep]);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 44;
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    const resize = () => {
      const rect = track.getBoundingClientRect();
      width = Math.max(0, rect.width);
      height = 44;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawProceduralLiana(ctx, width, height, currentRef.current, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(track);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(track);

    const tick = (now: number) => {
      if (isVisible && !document.hidden) {
        if (reducedMotion) {
          currentRef.current = targetRef.current;
          drawProceduralLiana(ctx, width, height, currentRef.current, 0);
        } else {
          const diff = targetRef.current - currentRef.current;
          if (Math.abs(diff) > 0.001) {
            currentRef.current += diff * 0.09;
          } else {
            currentRef.current = targetRef.current;
          }
          const breezePhase = ((now - startTime) / 1000) * 1.15;
          drawProceduralLiana(ctx, width, height, currentRef.current, breezePhase);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <nav aria-label="Шаги записи" className="mb-7">
      <div className="relative px-3 pt-2 pb-1 sm:px-5">
        {/* Procedural Growing Liana Canvas Track */}
        <div
          ref={trackRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[21px] right-9 left-9 h-[44px] -translate-y-1/2 sm:right-12 sm:left-12"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>

        {/* 3 Clickable Botanical Bud Nodes */}
        <ol className="relative z-10 flex items-start justify-between">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <li key={step.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onStepSelect(index)}
                  aria-current={isActive ? 'step' : undefined}
                  className="group flex min-h-[44px] min-w-[68px] flex-col items-center gap-2 focus-visible:outline-brass active:scale-[0.96] sm:min-w-[84px]"
                >
                  <span
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-200 ${
                      isActive
                        ? 'border-brass bg-forest-deep shadow-[0_0_0_3px_rgba(181,149,99,0.14)]'
                        : isCompleted
                          ? 'border-brass/85 bg-[#243225]'
                          : 'border-border-bark bg-forest-deep group-hover:border-brass/50'
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="h-3.5 w-3.5"
                    >
                      {isCompleted ? (
                        <path
                          d="M7 1.5 C7.9 4.6, 9.4 6.1, 12.5 7 C9.4 7.9, 7.9 9.4, 7 12.5 C6.1 9.4, 4.6 7.9, 1.5 7 C4.6 6.1, 6.1 4.6, 7 1.5 Z"
                          fill="#B59563"
                        />
                      ) : isActive ? (
                        <>
                          <path
                            d="M7 2 C8.8 4.4, 9.6 6.2, 7 11.5 C4.4 6.2, 5.2 4.4, 7 2 Z"
                            fill="#B59563"
                          />
                          <circle cx="7" cy="6.6" r="1.1" fill="#131B16" />
                        </>
                      ) : (
                        <circle cx="7" cy="7" r="2" stroke="#8F9F8B" strokeWidth="1" />
                      )}
                    </svg>
                  </span>

                  <span
                    className={`text-[11px] leading-none tracking-[0.06em] transition-colors duration-150 sm:text-xs ${
                      isActive
                        ? 'font-medium text-bone'
                        : isCompleted
                          ? 'text-brass'
                          : 'text-muted group-hover:text-bone/85'
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

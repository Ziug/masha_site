import logoFishBone from '../assets/logo-fish-bone.webp';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';

/**
 * Hand-authored engraved botanical & gothic ornaments, antique Victorian lace trims,
 * pointed lancet arch filigree, and Masha's embossed linocut fish wax seal.
 * Pure SVG / curated vector assets — zero emoji or unicode glyphs.
 */

export function EngravedCorners({ className = 'text-brass/55' }: { className?: string }) {
  const cornerSvg = (rotateClass: string) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      className={`pointer-events-none absolute z-10 h-4 w-4 ${className} ${rotateClass}`}
    >
      <path d="M1 17V1H17" stroke="currentColor" strokeWidth="1" />
      <path d="M5 13V5H13" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />
      <circle cx="5" cy="5" r="1" fill="currentColor" opacity="0.7" />
    </svg>
  );

  return (
    <>
      {cornerSvg('top-[-1px] left-[-1px]')}
      {cornerSvg('top-[-1px] right-[-1px] rotate-90')}
      {cornerSvg('bottom-[-1px] right-[-1px] rotate-180')}
      {cornerSvg('bottom-[-1px] left-[-1px] -rotate-90')}
    </>
  );
}

export function LaceDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex w-full items-center justify-center overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 720 14"
        fill="none"
        preserveAspectRatio="none"
        className="h-3.5 w-full max-w-4xl text-brass/30"
      >
        <line x1="0" y1="7" x2="292" y2="7" stroke="currentColor" strokeWidth="0.8" />
        <path
          d="M292 7 C302 2, 310 2, 320 7 C330 12, 338 12, 348 7 C354 4, 358 2, 360 2 C362 2, 366 4, 372 7 C382 12, 390 12, 400 7 C410 2, 418 2, 428 7"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="360" cy="7" r="1.4" fill="currentColor" opacity="0.75" />
        <circle cx="320" cy="7" r="1" fill="currentColor" opacity="0.5" />
        <circle cx="400" cy="7" r="1" fill="currentColor" opacity="0.5" />
        <line x1="428" y1="7" x2="720" y2="7" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

/**
 * Delicate gothic trefoil & thorn-bud botanical corner clasps in oxidized antique brass (#C5A36A).
 * Designed to anchor portfolio plates, editorial stationery folios, and archival cards.
 */
export function GothicCorners({ className = 'text-[#C5A36A]/65' }: { className?: string }) {
  const renderClasp = (positionClass: string) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none absolute z-10 h-6 w-6 ${className} ${positionClass}`}
    >
      {/* Primary architectural brass L-rule */}
      <path
        d="M1.5 30.5V1.5H30.5"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="square"
      />
      {/* Recessed inner engraving frame */}
      <path
        d="M5.5 23V5.5H23"
        stroke="currentColor"
        strokeWidth="0.65"
        opacity="0.58"
      />
      {/* Pointed gothic trefoil / ogive cusp tucked into the corner */}
      <path
        d="M1.5 13 C8.5 13, 13 8.5, 13 1.5"
        stroke="currentColor"
        strokeWidth="0.85"
        opacity="0.82"
      />
      <path
        d="M5.5 5.5 C9.2 6.8, 12.2 9.8, 13.5 13.5 C9.8 12.2, 6.8 9.2, 5.5 5.5 Z"
        stroke="currentColor"
        strokeWidth="0.75"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Delicate thorn flourishes along both arms */}
      <path
        d="M18.5 1.5 L20.5 4.2 M1.5 18.5 L4.2 20.5"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.72"
      />
      <circle cx="5.5" cy="5.5" r="1.25" fill="currentColor" opacity="0.9" />
      <circle cx="15.2" cy="15.2" r="0.85" fill="currentColor" opacity="0.55" />
    </svg>
  );

  return (
    <>
      {renderClasp('top-[-1px] left-[-1px]')}
      {renderClasp('top-[-1px] right-[-1px] rotate-90')}
      {renderClasp('bottom-[-1px] right-[-1px] rotate-180')}
      {renderClasp('bottom-[-1px] left-[-1px] -rotate-90')}
    </>
  );
}

/**
 * Seamless repeating Victorian floral lace border using the bespoke vector lace strip
 * with softly feathered left and right fades. Set `flip` to crown bottom chapter edges.
 */
export function LaceTrim({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const featherMask =
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.92) 7%, #000 18%, #000 82%, rgba(0,0,0,0.92) 93%, transparent 100%)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-11 w-full select-none overflow-hidden ${
        flip ? 'scale-y-[-1]' : ''
      } ${className}`}
      style={{
        maskImage: featherMask,
        WebkitMaskImage: featherMask,
      }}
    >
      <div
        className="h-full w-full opacity-35"
        style={{
          backgroundImage: `url("${REDESIGN_ASSETS.victorianLaceStripSvg.src}")`,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'top center',
          backgroundSize: '280px 42px',
        }}
      />
      {/* Subtle oxidized brass selvedge thread catching candlelight */}
      <div
        className="absolute inset-x-0 top-[2px] h-px opacity-30"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(197,163,106,0.75) 22%, rgba(239,232,220,0.6) 50%, rgba(197,163,106,0.75) 78%, transparent 100%)',
        }}
      />
    </div>
  );
}

/**
 * Pointed lancet gothic arch + thorny botanical spandrel filigree overlay.
 * Intended to sit inside a `relative` portrait container crowning the Hero tattoo relic plate.
 */
export function PointedArchOverlay({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 select-none overflow-hidden ${className}`}
    >
      <img
        src={REDESIGN_ASSETS.gothicArchFiligreeSvg.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-full w-full object-fill opacity-90 drop-shadow-[0_0_14px_rgba(197,163,106,0.18)]"
      />
      {/* Warm brass apex glint at the lancet spire */}
      <div
        className="absolute top-0 left-1/2 h-14 w-28 -translate-x-1/2 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 18%, rgba(197, 163, 106, 0.36) 0%, rgba(197, 163, 106, 0) 72%)',
        }}
      />
    </div>
  );
}

const WAX_SEAL_SIZES = {
  sm: 'w-14',
  md: 'w-20',
  lg: 'w-24',
} as const;

/**
 * Masha's linocut fish mark rendered directly without an enclosing circle.
 */
export function WaxSealStamp({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const widthClass = WAX_SEAL_SIZES[size];

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-flex shrink-0 select-none items-center justify-center ${widthClass} ${className}`}
    >
      <img
        src={logoFishBone}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-auto w-full object-contain opacity-95 drop-shadow-[0_3px_10px_rgba(0,0,0,0.72)]"
      />
    </span>
  );
}

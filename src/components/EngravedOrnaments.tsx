/**
 * Hand-authored 1px engraved botanical corner ornaments and a quiet lace-scallop divider.
 * Pure SVG strokes — zero emoji or unicode glyphs.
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

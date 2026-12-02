import { m, useReducedMotion } from 'motion/react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY } from '../config/siteConfig';
import { WORKS } from '../data/works';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';
import { PointedArchOverlay, WaxSealStamp } from './EngravedOrnaments';
import { HerbariumStage } from './three/HerbariumStage';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion() ?? false;
  const signatureWork = WORKS[0];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pt-16 sm:pt-20"
    >
      {/* Living 3D Nocturnal Herbarium & Candlelight Stage */}
      <HerbariumStage className="z-0" />

      {/* Subtle bottom chiaroscuro vignette ensuring ledger legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-transparent"
      />

      {/* Shared SVG clipPath matching gothic-arch-filigree.svg inner lancet ogive (420x560) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0" focusable="false">
        <defs>
          <clipPath id="hero-lancet-arch-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.0952 0.9286 L0.0952 0.4036 C0.0952 0.25 0.2333 0.1357 0.5 0.0679 C0.7667 0.1357 0.9048 0.25 0.9048 0.4036 L0.9048 0.9286 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Stage: Monumental Asymmetric Typography + Pointed-Arch Tattoo Relic */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-4 sm:px-8 sm:py-8 lg:py-10">
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.48, ease: EASE_OUT }}
          className="grid w-full grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Pointed-Arch Signature Tattoo Relic (Top on mobile, Right-Center on desktop) */}
          <div className="relative order-1 mx-auto w-[198px] sm:w-[252px] lg:order-2 lg:col-span-5 lg:ml-auto lg:w-full lg:max-w-[366px]">
            <a
              href="#works"
              aria-label={`Смотреть работы в архиве: ${signatureWork.title}`}
              className="group relative block aspect-[3/4] w-full bg-forest-deep/85 shadow-[0_28px_84px_rgba(0,0,0,0.68)] transition-transform duration-200 active:scale-[0.985]"
            >
              {/* True-color unfiltered tattoo photograph clipped cleanly inside lancet ogive */}
              <div
                className="absolute inset-0 overflow-hidden bg-forest-deep"
                style={{ clipPath: 'url(#hero-lancet-arch-clip)' }}
              >
                <img
                  src={signatureWork.card ?? signatureWork.image}
                  alt={signatureWork.alt}
                  width={signatureWork.width ?? 760}
                  height={signatureWork.height ?? 1013}
                  loading="eager"
                  fetchPriority="high"
                  style={{
                    objectPosition: signatureWork.objectPosition ?? '54% 52%',
                    transform: signatureWork.cropScale
                      ? `scale(${signatureWork.cropScale})`
                      : undefined,
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                />
              </div>

              {/* Gothic Lancet Arch & Botanical Filigree Crown */}
              <PointedArchOverlay className="pointer-events-none absolute inset-0 z-10 h-full w-full" />
            </a>

            {/* Tactile Linocut Fish Wax Seal anchored at lower-right corner */}
            <div className="pointer-events-none absolute -right-3 -bottom-3 z-20 sm:-right-4 sm:-bottom-4 lg:-right-5 lg:-bottom-5">
              <span className="inline-flex lg:hidden">
                <WaxSealStamp size="sm" />
              </span>
              <span className="hidden lg:inline-flex">
                <WaxSealStamp size="md" />
              </span>
            </div>

            {/* Quiet Desktop Archival Plate Index under the Relic */}
            <div className="mt-3 hidden items-baseline justify-between gap-3 px-1 lg:flex">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-sm text-brass/90 tabular-nums">01</span>
                <span className="font-display text-lg text-bone/90">{signatureWork.title}</span>
              </div>
              <span className="text-xs text-muted">{signatureWork.placement}</span>
            </div>
          </div>

          {/* Monumental Asymmetric Cyrillic Display Heading (Below relic on mobile, Left on desktop) */}
          <div className="relative order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            {/* Whisper-quiet museum botanical engraving behind the left margin on wide screens */}
            <img
              src={REDESIGN_ASSETS.belladonnaEngraving.src}
              alt=""
              aria-hidden="true"
              width={REDESIGN_ASSETS.belladonnaEngraving.width}
              height={REDESIGN_ASSETS.belladonnaEngraving.height}
              loading="eager"
              className="pointer-events-none absolute -top-14 -left-16 -z-10 hidden w-56 opacity-[0.14] select-none xl:block"
            />

            <h1 className="font-display max-w-[13ch] text-[2.25rem] leading-[0.98] font-normal tracking-[-0.025em] text-bone sm:text-5xl lg:max-w-[11ch] lg:text-[clamp(3.25rem,5.4vw,5.15rem)]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-4 hidden max-w-[38ch] text-base leading-relaxed text-muted lg:block">
              Авторские ботанические композиции, органичный орнамент и тонкая чёрная графика по
              естественным линиям тела.
            </p>
          </div>
        </m.div>
      </div>

      {/* Bottom Full-Width Architectural Ledger & Direct Actions */}
      <div className="relative z-20 border-t border-brass/22 bg-forest-deep/78 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3.5 sm:px-8 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          {/* Positioning & Price Ledger (zero middots, zero slashes, zero pills) */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs tracking-[0.03em] text-muted sm:text-sm lg:justify-start">
            <span className="text-bone/90">{COPY.hero.cityMetroLine}</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-brass/35 sm:inline-block" />
            <span className="hidden text-sage sm:inline">{COPY.hero.formatLine}</span>
            <span aria-hidden="true" className="h-3 w-px bg-brass/35" />
            <Link
              to="/prices/"
              onClick={() => trackGoal('view_prices')}
              className="group -my-2.5 inline-flex min-h-[44px] items-center text-bone tabular-nums transition-colors duration-150 hover:text-brass active:scale-[0.97]"
            >
              <span className="border-b border-brass/45 pb-px transition-colors duration-150 group-hover:border-brass">
                {COPY.hero.startingPrice}
              </span>
            </Link>
          </div>

          {/* Crisp 2-Action Row (2-col side-by-side on mobile, inline on desktop) */}
          <div className="grid w-full grid-cols-2 gap-2.5 sm:mx-auto sm:max-w-md lg:mx-0 lg:flex lg:w-auto lg:max-w-none lg:items-center lg:gap-3.5">
            <a
              href="#works"
              className="inline-flex min-h-[48px] items-center justify-center border border-bone/30 bg-bone px-4 text-xs font-medium tracking-[0.13em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.97] sm:px-7"
            >
              Смотреть архив
            </a>
            <a
              href="#booking"
              className="inline-flex min-h-[48px] items-center justify-center border border-brass/55 bg-forest-card/75 px-4 text-xs font-medium tracking-[0.13em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.97] sm:px-7"
            >
              {COPY.hero.ctaBook}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

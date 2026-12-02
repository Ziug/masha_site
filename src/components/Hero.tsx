import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.webp';
import floweringGreenVine from '../assets/flora/flowering_green_vine.webp';
import thornyBranch from '../assets/flora/thorny_branch.webp';
import fishBone from '../assets/logo-fish-bone.webp';
import moodRoses from '../assets/mood/mood-roses.webp';
import { COPY } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';
import { ForestDustCanvas } from './ForestDustCanvas';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest-deep pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />
      <ForestDustCanvas />

      {/* Quiet margin botanicals framing the folio edges */}
      <BotanicalDrift
        src={thornyBranch}
        width={375}
        height={666}
        origin="bottom left"
        variant="slow"
        parallax={22}
        eager
        imgClassName="flora-feather-tr"
        className="absolute -bottom-24 -left-16 z-10 w-40 opacity-35 sm:-bottom-10 sm:-left-10 sm:w-52 sm:opacity-65 lg:w-60 lg:opacity-75"
      />
      <BotanicalDrift
        src={floweringGreenVine}
        width={438}
        height={569}
        origin="top right"
        variant="alt"
        parallax={20}
        eager
        className="absolute top-10 -right-12 z-10 w-36 opacity-50 sm:top-12 sm:-right-8 sm:w-52 sm:opacity-70 lg:w-64 lg:opacity-75"
      />
      <BotanicalDrift
        src={autumnIvyBranch}
        width={369}
        height={676}
        origin="bottom right"
        variant="slow"
        parallax={26}
        eager
        className="absolute -right-10 -bottom-10 z-10 hidden w-48 opacity-60 md:block lg:w-56"
      />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Living Folio Title & Direct Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            <img
              src={fishBone}
              alt=""
              width={126}
              height={60}
              fetchPriority="high"
              className="stamp-mark mb-7 h-11 w-auto object-contain select-none sm:mb-8 sm:h-14"
            />

            <h1 className="font-display max-w-[14ch] text-[2.75rem] leading-[1.03] font-normal tracking-[-0.015em] text-bone sm:text-6xl lg:text-[4.5rem]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-5 text-sm tracking-[0.03em] text-muted sm:text-base">
              {COPY.hero.locationLine}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#works"
                className="inline-flex min-h-[50px] items-center justify-center border border-bone/30 bg-bone px-8 text-xs font-medium tracking-[0.14em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.97]"
              >
                {COPY.hero.ctaWorks}
              </a>
              <a
                href="#booking"
                className="inline-flex min-h-[50px] items-center justify-center border border-brass/40 bg-forest-card/65 px-8 text-xs font-medium tracking-[0.14em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.97]"
              >
                {COPY.hero.ctaBook}
              </a>
            </div>
          </div>

          {/* Right: Rare Gothic Arched Atmospheric Window (Dried Roses in Bottles) */}
          <div className="mx-auto w-full max-w-[280px] sm:max-w-[330px] lg:col-span-5 lg:ml-auto lg:max-w-[360px]">
            <div className="arch-frame bg-bark-espresso/80 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-forest-deep">
                <img
                  src={moodRoses}
                  alt="Сухие бордовые розы в тёмных бутылках на фоне хвойной стены"
                  width={680}
                  height={596}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

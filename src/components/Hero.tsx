import { motion, useReducedMotion } from 'motion/react';
import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.png';
import floweringGreenVine from '../assets/flora/flowering_green_vine.png';
import thornyBranch from '../assets/flora/thorny_branch.png';
import fishBone from '../assets/logo-fish-bone.png';
import moodRoses from '../assets/mood/mood-roses.jpg';
import { COPY } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';
import { ForestDustCanvas } from './ForestDustCanvas';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  const enter = (delay = 0) =>
    prefersReduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE_OUT },
        };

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
        origin="bottom left"
        variant="slow"
        parallax={22}
        imgClassName="flora-feather-tr"
        className="absolute -bottom-24 -left-16 z-10 w-40 opacity-35 sm:-bottom-10 sm:-left-10 sm:w-52 sm:opacity-65 lg:w-60 lg:opacity-75"
      />
      <BotanicalDrift
        src={floweringGreenVine}
        origin="top right"
        variant="alt"
        parallax={20}
        className="absolute top-10 -right-12 z-10 w-36 opacity-50 sm:top-12 sm:-right-8 sm:w-52 sm:opacity-70 lg:w-64 lg:opacity-75"
      />
      <BotanicalDrift
        src={autumnIvyBranch}
        origin="bottom right"
        variant="slow"
        parallax={26}
        className="absolute -right-10 -bottom-10 z-10 hidden w-48 opacity-60 md:block lg:w-56"
      />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Living Folio Title & Direct Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            <motion.img
              src={fishBone}
              alt=""
              width={126}
              height={60}
              fetchPriority="high"
              className="stamp-mark mb-7 h-11 w-auto object-contain select-none sm:mb-8 sm:h-14"
              {...enter(0.02)}
            />

            <motion.h1
              className="font-display max-w-[14ch] text-[2.75rem] leading-[1.03] font-normal tracking-[-0.015em] text-bone sm:text-6xl lg:text-[4.5rem]"
              {...enter(0.09)}
            >
              {COPY.hero.headline}
            </motion.h1>

            <motion.p
              className="mt-5 text-sm tracking-[0.03em] text-muted sm:text-base"
              {...enter(0.16)}
            >
              {COPY.hero.locationLine}
            </motion.p>

            <motion.div
              className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
              {...enter(0.22)}
            >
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
            </motion.div>
          </div>

          {/* Right: Rare Gothic Arched Atmospheric Window (Dried Roses in Bottles) */}
          <motion.div
            className="mx-auto w-full max-w-[280px] sm:max-w-[330px] lg:col-span-5 lg:ml-auto lg:max-w-[360px]"
            {...enter(0.18)}
          >
            <div className="arch-frame bg-bark-espresso/80 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-forest-deep">
                <img
                  src={moodRoses}
                  alt="Сухие бордовые розы в тёмных бутылках на фоне хвойной стены"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'motion/react';
import fishBone from '../assets/logo-fish-bone.png';
import thornyBranch from '../assets/flora/thorny_branch.png';
import floweringGreenVine from '../assets/flora/flowering_green_vine.png';
import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.png';
import { SITE_CONFIG, type Dictionary, type Locale } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';
import { ForestDustCanvas } from './ForestDustCanvas';

interface HeroProps {
  locale: Locale;
  t: Dictionary;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Hero({ locale, t }: HeroProps) {
  const prefersReduced = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EASE_EDITORIAL },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[min(100svh,880px)] flex-col justify-center overflow-hidden bg-forest-deep pt-22 pb-14 sm:pt-28 sm:pb-16"
    >
      {/* Subtle Candlelight Radial Glow */}
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />

      {/* Single Lightweight 2D Canvas for Forest Dust Motes */}
      <ForestDustCanvas />

      {/* Botanical Framing — Left Signature Thorny Moss Branch */}
      <BotanicalDrift
        src={thornyBranch}
        origin="bottom left"
        variant="slow"
        parallax={24}
        enablePointerLean
        eager
        imgClassName="flora-feather-tr"
        className="absolute -bottom-24 -left-16 z-10 w-40 opacity-40 sm:-bottom-10 sm:-left-10 sm:w-64 sm:opacity-65 lg:-bottom-6 lg:left-0 lg:w-76 lg:opacity-80"
      />

      {/* Botanical Framing — Top-Right Arching Green Vine */}
      <BotanicalDrift
        src={floweringGreenVine}
        origin="top right"
        variant="alt"
        parallax={20}
        enablePointerLean
        eager
        className="absolute top-10 -right-14 z-10 w-44 opacity-45 sm:top-12 sm:-right-8 sm:w-64 sm:opacity-60 lg:right-0 lg:w-80 lg:opacity-75"
      />

      {/* Botanical Framing — Subtle Lower-Right Russet Autumn Ivy (Desktop) */}
      <BotanicalDrift
        src={autumnIvyBranch}
        origin="bottom right"
        variant="slow"
        parallax={30}
        className="absolute -right-8 -bottom-16 z-10 hidden w-56 opacity-55 lg:block"
      />

      {/* Subtle Bottom Hairline & Gradient Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-24 bg-gradient-to-t from-forest-deep to-transparent"
      />

      {/* Main Centered Editorial Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        {/* Linocut Fish Seal Emblem */}
        <motion.div {...reveal(0.05)} className="mb-6 sm:mb-8">
          <img
            src={fishBone}
            alt=""
            aria-hidden="true"
            className="stamp-mark mx-auto h-12 w-auto opacity-92 sm:h-16"
          />
        </motion.div>

        {/* Quiet Booking & City Line (no pill box, no middot, no colored dot) */}
        <motion.p
          {...reveal(0.14)}
          className="mb-4 font-mono text-[11px] tracking-[0.16em] text-sage uppercase"
        >
          {SITE_CONFIG.bookingStatus.label[locale]}, {SITE_CONFIG.city[locale]}
        </motion.p>

        {/* Upright Editorial Display Headline */}
        <motion.h1
          id="hero-heading"
          {...reveal(0.22)}
          className="font-serif text-[2.5rem] leading-[1.06] font-light tracking-[-0.01em] text-bone sm:text-6xl lg:text-[4.65rem]"
        >
          <span className="block">{t.hero.headlineLine1}</span>
          <span className="block text-bone/92">{t.hero.headlineLine2}</span>
        </motion.h1>

        {/* 1-Line Positioning */}
        <motion.p
          {...reveal(0.3)}
          className="mt-5 max-w-xl text-sm leading-relaxed font-light text-muted sm:mt-6 sm:text-base"
        >
          {t.hero.subline}
        </motion.p>

        {/* Primary & Secondary Actions */}
        <motion.div
          {...reveal(0.38)}
          className="mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#works"
            className="inline-flex min-h-[48px] items-center justify-center border border-bone/30 bg-bone px-7 font-mono text-[11px] tracking-[0.16em] text-forest-deep uppercase transition-colors duration-300 hover:bg-vellum active:scale-[0.99]"
          >
            {t.hero.ctaWorks}
          </a>
          <a
            href="#booking"
            className="inline-flex min-h-[48px] items-center justify-center border border-border-moss bg-forest-card/75 px-7 font-mono text-[11px] tracking-[0.16em] text-bone uppercase transition-colors duration-300 hover:border-brass/60 hover:bg-bark-elevated/80 active:scale-[0.99]"
          >
            {t.hero.ctaBook}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.png';
import greenLeafyVine from '../assets/flora/green_leafy_vine.png';
import { SITE_CONFIG, type Dictionary } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';

interface ApproachProps {
  t: Dictionary;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Approach({ t }: ApproachProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden border-t border-border-bark/80 bg-bark-espresso py-20 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />

      {/* Subtle Muted Olive Sprig Margin Accent */}
      <BotanicalDrift
        src={greenLeafyVine}
        origin="top right"
        variant="alt"
        parallax={22}
        className="absolute -top-8 -right-12 z-0 w-52 opacity-35 sm:w-72 sm:opacity-45 lg:right-0 lg:w-80"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Manifesto Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
              {t.approach.eyebrow}
            </p>
            <h2
              id="approach-heading"
              className="font-serif text-4xl font-light tracking-[-0.01em] text-bone sm:text-5xl"
            >
              {t.approach.heading}
            </h2>

            {/* Small Linocut Fish Divider Stamp */}
            <div className="mt-7 flex items-center gap-4">
              <img
                src={fishBone}
                alt=""
                aria-hidden="true"
                className="h-6 w-auto opacity-75"
              />
              <span aria-hidden="true" className="h-px flex-1 bg-border-bark" />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7 lg:pt-4">
            <p className="font-serif text-2xl leading-[1.38] font-light text-bone sm:text-[1.75rem]">
              {t.approach.manifesto}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed font-light text-muted sm:text-base">
              {t.approach.secondary}
            </p>
          </div>
        </div>

        {/* 3-Step Session Rhythm */}
        <div className="mt-16 border-t border-border-bark pt-12 sm:mt-20 sm:pt-14">
          <p className="mb-8 font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
            {t.approach.rhythmLabel}
          </p>

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {t.approach.steps.map((step, idx) => (
              <motion.li
                key={step.index}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0.05 : 0.62,
                  delay: prefersReduced ? 0 : idx * 0.09,
                  ease: EASE_EDITORIAL,
                }}
                className="border-t border-border-bark/90 pt-5"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] text-sage">
                  {step.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-light text-bone">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-muted">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Lightweight Available Flash Note */}
        <div className="mt-14 flex flex-col justify-between gap-4 border border-border-bark bg-bark-elevated/55 px-6 py-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-brass uppercase">
              {t.approach.flashNoteTitle}
            </p>
            <p className="mt-1.5 text-sm font-light text-muted">
              {t.approach.flashNoteBody}
            </p>
          </div>
          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-[44px] shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-bone uppercase"
          >
            <span>{t.approach.flashLinkLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

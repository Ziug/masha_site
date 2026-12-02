import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import whiteIrises from '../assets/flora/white_irises.webp';
import moodChrysanthemums from '../assets/mood/mood-chrysanthemums.webp';
import moodMoss from '../assets/mood/mood-moss.webp';
import { COPY } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';
import { EngravedCorners, LaceDivider } from './EngravedOrnaments';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function MoodInterlude() {
  const prefersReduced = useReducedMotion();
  const [careOpen, setCareOpen] = useState(false);

  return (
    <section
      aria-label="Атмосфера и детали"
      className="relative overflow-hidden bg-bark-espresso py-20 sm:py-28"
    >
      <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />
      <LaceDivider className="mb-14 px-5 sm:mb-20" />

      <BotanicalDrift
        src={whiteIrises}
        width={374}
        height={667}
        origin="bottom right"
        variant="alt"
        parallax={24}
        className="absolute -right-12 -bottom-10 z-0 hidden w-48 opacity-40 lg:block xl:w-56"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Small Atmospheric Moodboard Pair: Arched Moss Bark + Framed Chrysanthemums */}
          <div className="flex items-end justify-center gap-5 md:col-span-6 md:justify-start sm:gap-6">
            <m.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="arch-frame w-36 shrink-0 bg-forest-deep/80 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.4)] sm:w-44"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-t-[999px]">
                <img
                  src={moodMoss}
                  alt="Фактура мшистой коры"
                  width={196}
                  height={210}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover brightness-[0.88] contrast-[1.05]"
                />
              </div>
            </m.div>

            <m.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="engraved-frame relative mb-5 w-44 bg-forest-deep/80 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:w-56"
            >
              <EngravedCorners className="text-brass/45" />
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={moodChrysanthemums}
                  alt="Тёмные бордовые хризантемы и свеча"
                  width={480}
                  height={368}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover brightness-[0.88] contrast-[1.06] saturate-[0.9]"
                />
              </div>
            </m.div>
          </div>

          {/* One Quiet Line + Optional Collapsed Care Disclosure */}
          <div className="md:col-span-6">
            <p className="font-display text-3xl leading-[1.18] font-normal text-bone sm:text-4xl">
              {COPY.interlude.line}
            </p>

            <div className="mt-8 border-t border-brass/20 pt-5">
              <button
                type="button"
                aria-expanded={careOpen}
                aria-controls="care-notes"
                onClick={() => setCareOpen((o) => !o)}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-sm tracking-[0.04em] text-muted transition-colors duration-150 hover:text-bone active:scale-[0.98]"
              >
                <span>{COPY.interlude.careToggle}</span>
                <ChevronDown
                  className={`h-4 w-4 text-brass transition-transform duration-200 ${
                    careOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.6}
                />
              </button>

              <AnimatePresence initial={false}>
                {careOpen && (
                  <m.div
                    id="care-notes"
                    initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={prefersReduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0.05 : 0.26, ease: EASE_OUT }}
                    className="overflow-hidden"
                  >
                    <dl className="mt-4 space-y-4 border-l border-brass/25 pl-4">
                      {COPY.interlude.careItems.map((item) => (
                        <div key={item.title}>
                          <dt className="text-xs font-medium tracking-[0.06em] text-bone uppercase">
                            {item.title}
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-muted">
                            {item.body}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

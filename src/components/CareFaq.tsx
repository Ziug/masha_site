import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import trailingHeartleafVine from '../assets/flora/trailing_heartleaf_vine.png';
import type { Dictionary } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';

interface CareFaqProps {
  t: Dictionary;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function CareFaq({ t }: CareFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="care"
      aria-labelledby="care-heading"
      className="relative overflow-hidden border-t border-border-moss/70 bg-forest-deep py-20 sm:py-28 lg:py-32"
    >
      {/* Wispy Olive-Brown Tendril Margin Accent */}
      <BotanicalDrift
        src={trailingHeartleafVine}
        origin="top left"
        variant="slow"
        parallax={26}
        className="absolute top-12 -left-14 z-0 hidden w-48 opacity-40 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column Heading */}
          <div className="lg:col-span-4">
            <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
              {t.faq.eyebrow}
            </p>
            <h2
              id="care-heading"
              className="font-serif text-4xl font-light tracking-[-0.01em] text-bone sm:text-5xl"
            >
              {t.faq.heading}
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed font-light text-muted">
              {t.faq.intro}
            </p>
          </div>

          {/* Right Column Accordion */}
          <div className="border-t border-border-moss/80 lg:col-span-8">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div
                  key={item.question}
                  className="border-b border-border-moss/80"
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-vellum sm:py-5"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-sage">
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-xl font-light text-bone sm:text-2xl">
                          {item.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-border-moss/70 text-sage transition-colors"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-45 text-bone' : ''
                          }`}
                          strokeWidth={1.5}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 'auto', opacity: 1 }
                        }
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReduced ? 0.05 : 0.36,
                          ease: EASE_EDITORIAL,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 text-sm leading-relaxed font-light text-muted sm:pl-9 sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

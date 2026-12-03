import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import moodRoses from '../assets/mood/mood-roses.webp';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import type { BookingReference } from '../data/works';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';
import { BotanicalDrift } from './BotanicalDrift';
import { PointedArchOverlay } from './EngravedOrnaments';
import { WarmLeadShelf } from './WarmLeadShelf';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface MoodInterludeProps {
  onBookFlash?: (ref: BookingReference) => void;
}

export function MoodInterlude({ onBookFlash }: MoodInterludeProps = {}) {
  const prefersReduced = useReducedMotion() ?? false;
  const [careOpen, setCareOpen] = useState(false);

  const [sterilityItem, spaceItem, pricingItem] = COPY.trust.items;

  return (
    <section
      aria-label="Атмосфера и детали"
      className="relative overflow-hidden bg-forest-deep"
    >
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />

      {/* Quiet botanical margins visible across mobile and desktop */}
      <BotanicalDrift
        src={REDESIGN_ASSETS.heartleafVine.src}
        width={REDESIGN_ASSETS.heartleafVine.width}
        height={REDESIGN_ASSETS.heartleafVine.height}
        origin="top left"
        variant="alt"
        parallax={18}
        className="absolute -top-6 -left-10 z-0 w-32 opacity-22 sm:w-44 sm:opacity-26 lg:-left-12 lg:w-52 lg:opacity-30"
      />
      <BotanicalDrift
        src={REDESIGN_ASSETS.whiteLiliesCutout.src}
        width={REDESIGN_ASSETS.whiteLiliesCutout.width}
        height={REDESIGN_ASSETS.whiteLiliesCutout.height}
        origin="bottom right"
        variant="slow"
        parallax={20}
        className="absolute -right-10 -bottom-8 z-0 w-32 opacity-22 sm:w-40 sm:opacity-26 lg:-right-12 lg:w-48 lg:opacity-30"
      />

      {/* Shared SVG lancet arch clip for the Dried Roses Relic */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0" focusable="false">
        <defs>
          <clipPath id="mood-roses-lancet-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.0952 0.9286 L0.0952 0.4036 C0.0952 0.25 0.2333 0.1357 0.5 0.0679 C0.7667 0.1357 0.9048 0.25 0.9048 0.4036 L0.9048 0.9286 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        {/* Band 1: Compact Chiaroscuro Editorial Pair (Single Specimen + Quiet Line + Care Drawer) */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Compact Pointed-Arch Dried Burgundy Roses Specimen */}
          <div className="mx-auto w-[190px] sm:w-[230px] lg:col-span-4 lg:mx-0 lg:w-full lg:max-w-[290px]">
            <div className="relative aspect-[3/4] w-full bg-bark-espresso/85 shadow-[0_22px_56px_rgba(0,0,0,0.5)]">
              <div
                className="absolute inset-0 overflow-hidden bg-forest-deep"
                style={{ clipPath: 'url(#mood-roses-lancet-clip)' }}
              >
                <img
                  src={moodRoses}
                  alt="Сухие бордовые розы в тёмных бутылках на фоне хвойной стены"
                  width={680}
                  height={596}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent"
                />
              </div>
              <PointedArchOverlay className="pointer-events-none absolute inset-0 z-10 h-full w-full" />
            </div>
          </div>

          {/* Right: Editorial Line + Quiet Collapsible Care Notes */}
          <div className="lg:col-span-8">
            <p className="font-display max-w-[20ch] text-2xl leading-[1.15] font-normal text-bone sm:text-3xl lg:text-[2.5rem]">
              {COPY.interlude.line}
            </p>

            <button
              type="button"
              aria-expanded={careOpen}
              aria-controls="care-notes"
              onClick={() => setCareOpen((o) => !o)}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2.5 text-sm tracking-[0.04em] text-muted transition-colors duration-150 hover:text-bone active:scale-[0.98] sm:mt-5"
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
                  transition={{ duration: prefersReduced ? 0.05 : 0.24, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <dl className="mt-3.5 space-y-3.5 border-l border-brass/30 pl-4">
                    {COPY.interlude.careItems.map((item) => (
                      <div key={item.title}>
                        <dt className="text-xs font-medium tracking-[0.06em] text-bone uppercase">
                          {item.title}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-muted">{item.body}</dd>
                      </div>
                    ))}
                  </dl>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Band 2: Compact 3-Column Apothecary Trust Ledger */}
        <div className="mt-10 border-t border-brass/20 pt-6 sm:mt-12 sm:pt-8">
          <div className="grid grid-cols-1 divide-y divide-brass/18 md:grid-cols-3 md:divide-x md:divide-y-0 md:divide-brass/18">
            <div className="py-3.5 first:pt-0 md:px-6 md:py-0 md:first:pl-0">
              <h3 className="text-[11px] font-medium tracking-[0.11em] text-brass uppercase">
                {sterilityItem.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{sterilityItem.value}</p>
            </div>

            <div className="py-3.5 md:px-6 md:py-0">
              <h3 className="text-[11px] font-medium tracking-[0.11em] text-brass uppercase">
                {spaceItem.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{spaceItem.value}</p>
              <a
                href={SITE_CONFIG.studio.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal('click_yandex_maps', { source: 'trust_ledger' })}
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs tracking-[0.04em] text-bone/90 transition-colors duration-150 hover:text-brass active:scale-[0.97]"
              >
                <span className="border-b border-brass/40 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                  {COPY.trust.reviewsLink}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brass/80" strokeWidth={1.6} />
              </a>
            </div>

            <div className="py-3.5 last:pb-0 md:px-6 md:py-0 md:last:pr-0">
              <h3 className="text-[11px] font-medium tracking-[0.11em] text-brass uppercase">
                {pricingItem.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted tabular-nums">
                {pricingItem.value}
              </p>
              <Link
                to="/prices/"
                onClick={() => trackGoal('view_prices')}
                className="group inline-flex min-h-[44px] items-center text-xs tracking-[0.04em] text-bone/90 transition-colors duration-150 hover:text-brass active:scale-[0.97]"
              >
                <span className="border-b border-brass/40 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                  {COPY.booking.pricesLinkLabel}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Band 3: Compact Warm-Lead Cabinet («Свободные флеши и окна») */}
        <WarmLeadShelf onBookFlash={onBookFlash} />
      </div>
    </section>
  );
}

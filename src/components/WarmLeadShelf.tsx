import { ArrowUpRight } from 'lucide-react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import { FLASH_PREVIEW, WARM_LEAD_META, type FlashItem } from '../data/flashes';
import type { BookingReference } from '../data/works';
import { useNavigate } from '../router';
import { trackGoal } from '../utils/analytics';
import { GothicCorners } from './EngravedOrnaments';

export interface WarmLeadShelfProps {
  onBookFlash?: (ref: BookingReference) => void;
}

export function WarmLeadShelf({ onBookFlash }: WarmLeadShelfProps) {
  const navigate = useNavigate();

  const telegramHref = WARM_LEAD_META.channelActive
    ? WARM_LEAD_META.channelUrl
    : `${SITE_CONFIG.socials.telegramUrl}?text=${encodeURIComponent(COPY.warmLead.directPrefill)}`;

  const telegramLabel = WARM_LEAD_META.channelActive
    ? COPY.warmLead.channelCta
    : COPY.warmLead.directCta;

  const handleTelegramClick = () => {
    trackGoal('click_telegram_channel', {
      mode: WARM_LEAD_META.channelActive ? 'channel' : 'direct',
    });
    if (!WARM_LEAD_META.channelActive) {
      trackGoal('click_telegram', { source: 'warm_lead' });
    }
  };

  const handleBookFlash = (flash: FlashItem) => {
    const ref: BookingReference = {
      kind: 'flash',
      id: flash.id,
      title: flash.title,
      placement: flash.placementHint,
      approxSize: flash.approxSize,
      price: flash.price,
      thumb: flash.image,
    };
    if (onBookFlash) {
      onBookFlash(ref);
    } else {
      trackGoal('click_flash_book', { flash_id: flash.id });
      navigate('/#booking');
    }
  };

  return (
    <div className="relative mt-8 overflow-hidden border border-brass/28 bg-bark-espresso/85 p-5 sm:mt-10 sm:p-7">
      <GothicCorners className="text-brass/60" />

      {/* Quiet botanical specimen plate watermark in right corner */}
      <img
        src={REDESIGN_ASSETS.roseRedouteCutout.src}
        alt=""
        aria-hidden="true"
        width={REDESIGN_ASSETS.roseRedouteCutout.width}
        height={REDESIGN_ASSETS.roseRedouteCutout.height}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -top-8 -right-8 w-36 opacity-[0.14] select-none sm:-top-10 sm:-right-8 sm:w-44 sm:opacity-[0.12]"
      />

      <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl leading-tight font-normal text-bone sm:text-[2rem]">
            {COPY.warmLead.eyebrow}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{COPY.warmLead.body}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2.5">
          <a
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTelegramClick}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-brass/65 bg-brass/14 px-5 text-xs font-medium tracking-[0.11em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/24 active:scale-[0.97]"
          >
            <span>{telegramLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
          </a>

          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGoal('click_instagram', { source: 'warm_lead' })}
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-muted uppercase transition-colors duration-150 hover:text-bone active:scale-[0.97]"
          >
            <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
              Instagram
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-brass/80" strokeWidth={1.6} />
          </a>
        </div>
      </div>

      {FLASH_PREVIEW.length > 0 && (
        <div
          className="relative z-10 mt-6 flex gap-3.5 overflow-x-auto pb-1"
          style={{ touchAction: 'pan-x' }}
          aria-label={COPY.warmLead.eyebrow}
        >
          {FLASH_PREVIEW.map((flash) => {
            const isAvailable = flash.status === 'available';
            return (
              <article
                key={flash.id}
                className="relative flex w-[232px] shrink-0 flex-col justify-between border border-brass/28 bg-forest-deep/80 p-3.5"
              >
                <GothicCorners className="text-brass/45" />
                <div>
                  {flash.image && (
                    <div className="mb-3 aspect-[4/3] w-full overflow-hidden bg-forest-deep">
                      <img
                        src={flash.image}
                        alt={flash.alt ?? flash.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <h3 className="font-display text-lg leading-snug font-normal text-bone">
                    {flash.title}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-muted tabular-nums">
                    <span>{flash.approxSize}</span>
                    <span aria-hidden="true" className="h-2.5 w-px bg-brass/35" />
                    <span className="text-brass">{flash.price}</span>
                  </div>

                  {flash.placementHint && (
                    <p className="mt-1.5 text-xs text-sage">{flash.placementHint}</p>
                  )}
                </div>

                <div className="mt-4">
                  {isAvailable ? (
                    <button
                      type="button"
                      onClick={() => handleBookFlash(flash)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center border border-brass/65 bg-brass/14 px-3 text-[11px] font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/24 active:scale-[0.97]"
                    >
                      {COPY.warmLead.flashCta}
                    </button>
                  ) : (
                    <span className="inline-flex min-h-[44px] w-full items-center justify-center border border-border-moss px-3 text-[11px] tracking-[0.08em] text-sage uppercase">
                      {COPY.warmLead.flashReservedLabel}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

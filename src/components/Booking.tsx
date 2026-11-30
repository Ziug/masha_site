import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Copy, ExternalLink, Send } from 'lucide-react';
import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.png';
import purpleParrotTulips from '../assets/flora/purple_parrot_tulips.png';
import { SITE_CONFIG, type Dictionary, type Locale } from '../config/siteConfig';
import { BotanicalDrift } from './BotanicalDrift';

interface BookingProps {
  locale: Locale;
  t: Dictionary;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Booking({ locale, t }: BookingProps) {
  const prefersReduced = useReducedMotion();
  const [placement, setPlacement] = useState('');
  const [size, setSize] = useState('');
  const [direction, setDirection] = useState('');
  const [timing, setTiming] = useState('');
  const [details, setDetails] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const filledCount = useMemo(() => {
    let count = 0;
    if (direction) count += 1;
    if (placement.trim()) count += 1;
    if (size) count += 1;
    if (timing.trim()) count += 1;
    if (details.trim()) count += 1;
    return count;
  }, [direction, placement, size, timing, details]);

  const assembledMessage = useMemo(() => {
    const lines = [t.booking.templateGreeting];
    if (direction) lines.push(`${t.booking.templateType}: ${direction}`);
    if (placement.trim()) lines.push(`${t.booking.templatePlacement}: ${placement.trim()}`);
    if (size) lines.push(`${t.booking.templateSize}: ${size}`);
    if (timing.trim()) lines.push(`${t.booking.templateWhen}: ${timing.trim()}`);
    if (details.trim()) lines.push(`${t.booking.templateDetails}: ${details.trim()}`);
    return lines.join('\n');
  }, [direction, placement, size, timing, details, t.booking]);

  const telegramDirectUrl = useMemo(() => {
    const base = SITE_CONFIG.socials.telegramUrl;
    const encoded = encodeURIComponent(assembledMessage);
    return `${base}?text=${encoded}`;
  }, [assembledMessage]);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(assembledMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const el = document.createElement('textarea');
      el.value = assembledMessage;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleCopyAndOpenTelegram = async () => {
    await copyMessage();
    window.open(telegramDirectUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative overflow-hidden border-t border-border-bark/80 bg-bark-espresso py-20 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />

      {/* Botanical Margins: Autumn Ivy (Left) & Dried Burgundy Tulips (Right) */}
      <BotanicalDrift
        src={autumnIvyBranch}
        origin="bottom left"
        variant="slow"
        parallax={24}
        className="absolute -bottom-10 -left-14 z-0 hidden w-56 opacity-45 lg:block"
      />
      <BotanicalDrift
        src={purpleParrotTulips}
        origin="top right"
        variant="alt"
        parallax={26}
        className="absolute top-14 -right-14 z-0 hidden w-56 opacity-45 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Zero-Friction DM Actions */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
              {t.booking.eyebrow}
            </p>
            <h2
              id="booking-heading"
              className="font-serif text-4xl font-light tracking-[-0.01em] text-bone sm:text-5xl"
            >
              {t.booking.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed font-light text-muted sm:text-base">
              {t.booking.intro}
            </p>

            {/* Status & City Note */}
            <div className="mt-7 border-y border-border-bark py-4">
              <p className="font-mono text-[11px] tracking-[0.15em] text-bone uppercase">
                {SITE_CONFIG.bookingStatus.label[locale]}
              </p>
              <p className="mt-1.5 text-sm font-light text-muted">
                {SITE_CONFIG.city[locale]}, {SITE_CONFIG.studioNote[locale].toLowerCase()}
              </p>
            </div>

            {/* Direct DM Buttons */}
            <div className="mt-7 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.16em] text-brass uppercase">
                {t.booking.directLabel}
              </p>
              <a
                href={telegramDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-between border border-bone/30 bg-bone px-5 font-mono text-[11px] font-medium tracking-[0.16em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.985]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Send className="h-4 w-4" strokeWidth={1.6} />
                  {t.booking.telegramCta}
                </span>
                <span className="text-[10px] opacity-75">
                  {SITE_CONFIG.socials.telegramHandle}
                </span>
              </a>

              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-between border border-border-bark bg-bark-elevated/70 px-5 font-mono text-[11px] tracking-[0.16em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/70 hover:bg-bark-elevated active:scale-[0.985]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
                  {t.booking.instagramCta}
                </span>
                <span className="text-[10px] text-muted">
                  {SITE_CONFIG.socials.instagramHandle}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Elevated Editorial Stationery Booking Note Builder */}
          <div className="border border-border-bark/90 border-t-2 border-t-brass/45 bg-forest-card/90 p-5 sm:p-8 lg:col-span-7">
            <div className="mb-6 border-b border-border-moss/80 pb-4">
              <p className="font-mono text-[10px] tracking-[0.18em] text-brass uppercase">
                {t.booking.builderEyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-light text-bone sm:text-3xl">
                {t.booking.builderTitle}
              </h3>
              <p className="mt-1 text-xs font-light text-muted">
                {t.booking.builderHint}
              </p>
            </div>

            <div className="space-y-6">
              {/* Direction: Full-width tactile radio rows on mobile, 3-up on desktop */}
              <fieldset>
                <legend className="mb-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  {t.booking.typeLabel}
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {t.booking.typeOptions.map((opt) => {
                    const active = direction === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDirection(active ? '' : opt)}
                        className={`flex min-h-[48px] w-full items-center gap-3 border px-3.5 py-2.5 text-left text-[15px] leading-snug transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] sm:text-sm ${
                          active
                            ? 'border-brass/85 bg-brass/12 text-bone shadow-[inset_0_0_0_1px_rgba(181,149,99,0.2)]'
                            : 'border-border-moss bg-forest-deep/55 text-bone/85 hover:border-brass/55 hover:text-bone'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                            active
                              ? 'border-brass bg-brass text-forest-deep'
                              : 'border-sage/60 bg-transparent'
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5" strokeWidth={2.6} />}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Placement & Preferred Timing (16px inputs for iOS Safari zoom hygiene) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {t.booking.placementLabel}
                  </span>
                  <input
                    type="text"
                    value={placement}
                    onChange={(e) => setPlacement(e.target.value)}
                    placeholder={t.booking.placementPlaceholder}
                    enterKeyHint="next"
                    autoComplete="off"
                    className="min-h-[48px] w-full border border-border-moss/95 border-b-sage/50 bg-forest-deep/90 px-3.5 text-base leading-snug text-bone placeholder:text-sage/80 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {t.booking.monthLabel}
                  </span>
                  <input
                    type="text"
                    value={timing}
                    onChange={(e) => setTiming(e.target.value)}
                    placeholder={t.booking.monthPlaceholder}
                    enterKeyHint="next"
                    autoComplete="off"
                    className="min-h-[48px] w-full border border-border-moss/95 border-b-sage/50 bg-forest-deep/90 px-3.5 text-base leading-snug text-bone placeholder:text-sage/80 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                  />
                </label>
              </div>

              {/* Approx. Size: Balanced 3-column segmented grid on mobile & desktop */}
              <fieldset>
                <legend className="mb-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  {t.booking.sizeLabel}
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {t.booking.sizeOptions.map((opt) => {
                    const active = size === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSize(active ? '' : opt.value)}
                        className={`flex min-h-[60px] flex-col items-center justify-center gap-0.5 border px-2 py-2.5 text-center transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] ${
                          active
                            ? 'border-brass/85 bg-brass/12 text-bone shadow-[inset_0_0_0_1px_rgba(181,149,99,0.2)]'
                            : 'border-border-moss bg-forest-deep/55 text-bone/85 hover:border-brass/55 hover:text-bone'
                        }`}
                      >
                        <span className="text-[13px] leading-tight font-medium">
                          {opt.label}
                        </span>
                        <span
                          className={`font-mono text-[11px] leading-tight ${
                            active ? 'text-bone/80' : 'text-sage'
                          }`}
                        >
                          {opt.range}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Mood or Idea (16px textarea) */}
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  {t.booking.noteLabel}
                </span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.booking.notePlaceholder}
                  enterKeyHint="done"
                  className="min-h-[92px] w-full resize-none border border-border-moss/95 border-b-sage/50 bg-forest-deep/90 px-3.5 py-3 text-base leading-snug text-bone placeholder:text-sage/80 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                />
              </label>

              {/* Compact Collapsible Message Preview Disclosure */}
              <div>
                <button
                  type="button"
                  aria-expanded={previewOpen}
                  aria-controls="booking-note-preview"
                  onClick={() => setPreviewOpen((o) => !o)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-3 border border-border-moss/85 bg-forest-deep/65 px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-brass/55"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="truncate font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                      {t.booking.previewLabel}
                    </span>
                    {filledCount > 0 && (
                      <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-brass">
                        {filledCount} {t.booking.filledOfWord} 5
                      </span>
                    )}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-sage uppercase">
                    <span>{previewOpen ? t.booking.previewHide : t.booking.previewShow}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        previewOpen ? 'rotate-180 text-bone' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {previewOpen && (
                    <motion.div
                      id="booking-note-preview"
                      initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={prefersReduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReduced ? 0.05 : 0.24,
                        ease: EASE_EDITORIAL,
                      }}
                      className="overflow-hidden"
                    >
                      <pre className="mt-2 whitespace-pre-wrap border border-border-moss/80 bg-forest-deep/90 p-3.5 font-sans text-[13px] leading-relaxed text-bone/90">
                        {assembledMessage}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Bar: Unmistakable Primary Bone Telegram CTA + Secondary Copy */}
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopyAndOpenTelegram}
                  className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 border border-bone/30 bg-bone px-5 font-mono text-[11px] font-medium tracking-[0.15em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.985]"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{t.booking.copyAndTelegram}</span>
                </button>
                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-border-moss bg-forest-deep/75 px-5 font-mono text-[11px] tracking-[0.14em] text-bone uppercase transition-[border-color,color,transform] duration-150 hover:border-brass/70 active:scale-[0.985]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brass" strokeWidth={1.8} />
                      <span>{t.booking.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{t.booking.copyNote}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

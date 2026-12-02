import { useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Send } from 'lucide-react';
import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.webp';
import trailingHeartleafVine from '../assets/flora/trailing_heartleaf_vine.webp';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import { trackGoal } from '../utils/analytics';
import { BotanicStepBar } from './BotanicStepBar';
import { BotanicalDrift } from './BotanicalDrift';
import { EngravedCorners, LaceDivider } from './EngravedOrnaments';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Booking() {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [stepDir, setStepDir] = useState(1);

  const [direction, setDirection] = useState('');
  const [size, setSize] = useState('');
  const [placement, setPlacement] = useState('');
  const [timing, setTiming] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const goToStep = (next: number) => {
    const clamped = Math.max(0, Math.min(COPY.booking.steps.length - 1, next));
    setStepDir(clamped >= step ? 1 : -1);
    setStep(clamped);
  };

  const assembledMessage = useMemo(() => {
    const lines: string[] = [COPY.booking.templateGreeting];
    if (direction) lines.push(`${COPY.booking.templateType}: ${direction}`);
    if (size) lines.push(`${COPY.booking.templateSize}: ${size}`);
    if (placement.trim()) lines.push(`${COPY.booking.templatePlacement}: ${placement.trim()}`);
    if (timing.trim()) lines.push(`${COPY.booking.templateWhen}: ${timing.trim()}`);
    if (details.trim()) lines.push(`${COPY.booking.templateDetails}: ${details.trim()}`);
    return lines.join('\n');
  }, [direction, size, placement, timing, details]);

  const telegramDirectUrl = useMemo(() => {
    const base = SITE_CONFIG.socials.telegramUrl;
    const encoded = encodeURIComponent(assembledMessage);
    return `${base}?text=${encoded}`;
  }, [assembledMessage]);

  const copyMessage = async (shouldTrack = true) => {
    if (shouldTrack) {
      trackGoal('copy_booking_message');
    }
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
    trackGoal('click_telegram');
    await copyMessage(false);
    window.open(telegramDirectUrl, '_blank', 'noopener,noreferrer');
  };

  const handleInstagramWithTemplate = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackGoal('click_instagram');
    await copyMessage(false);
    window.open(SITE_CONFIG.socials.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  const stepVariants = prefersReduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 14 : -14 }),
        center: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -14 : 14 }),
      };

  const hasStep2Input = Boolean(placement.trim() || timing.trim() || details.trim());

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative overflow-hidden bg-forest-deep pt-12 pb-24 sm:pt-16 sm:pb-32"
    >
      <LaceDivider className="mb-16 px-5 sm:mb-20" />

      <BotanicalDrift
        src={autumnIvyBranch}
        width={369}
        height={676}
        origin="bottom left"
        variant="slow"
        parallax={22}
        className="absolute -bottom-10 -left-14 z-0 hidden w-56 opacity-45 lg:block"
      />
      <BotanicalDrift
        src={trailingHeartleafVine}
        width={393}
        height={634}
        origin="top right"
        variant="alt"
        parallax={20}
        className="absolute top-16 -right-12 z-0 hidden w-52 opacity-40 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Zero-Friction Chat Links */}
          <div className="min-w-0 lg:col-span-5">
            <h2
              id="booking-heading"
              className="font-display text-4xl font-normal tracking-[-0.01em] text-bone sm:text-5xl lg:text-[3.5rem]"
            >
              {COPY.booking.heading}
            </h2>

            <p className="mt-4 text-sm text-muted">
              {SITE_CONFIG.city}, {SITE_CONFIG.studio.streetAddress}
            </p>
            <p className="mt-1.5 text-xs text-sage">
              <a
                href={SITE_CONFIG.studio.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sage transition-colors hover:text-bone"
              >
                {SITE_CONFIG.studio.spaceName} на Яндекс Картах
              </a>
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={telegramDirectUrl}
                onClick={() => trackGoal('click_telegram')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-between border border-bone/30 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Send className="h-4 w-4" strokeWidth={1.6} />
                  {COPY.booking.telegramCta}
                </span>
                <span className="text-xs font-normal tracking-normal normal-case opacity-85">
                  {SITE_CONFIG.socials.telegramHandle}
                </span>
              </a>

              <a
                href={SITE_CONFIG.socials.instagramUrl}
                onClick={handleInstagramWithTemplate}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-between border border-brass/35 bg-bark-espresso/75 px-5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/75 hover:bg-bark-elevated active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ExternalLink className="h-4 w-4 text-brass" strokeWidth={1.6} />
                  {COPY.booking.instagramCta}
                </span>
                <span className="text-xs font-normal tracking-normal text-muted normal-case">
                  {SITE_CONFIG.socials.instagramHandle}
                </span>
              </a>
            </div>
          </div>

          {/* Right: Compact Multi-Step Botanical Booking Stationery */}
          <div className="engraved-frame relative min-w-0 bg-bark-espresso/85 p-5 shadow-[0_22px_54px_rgba(0,0,0,0.38)] sm:p-8 lg:col-span-7">
            <EngravedCorners className="text-brass/60" />

            <h3 className="font-display mb-5 text-2xl font-normal text-bone sm:text-3xl">
              {COPY.booking.builderTitle}
            </h3>

            {/* Botanical Vine Progress Bar */}
            <BotanicStepBar
              steps={COPY.booking.steps}
              currentStep={step}
              onStepSelect={goToStep}
            />

            {/* Step Viewport */}
            <div className="min-h-[250px] border-t border-brass/18 pt-6">
              <AnimatePresence mode="wait" custom={stepDir} initial={false}>
                {step === 0 && (
                  <m.div
                    key="step-0"
                    custom={stepDir}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: prefersReduced ? 0.05 : 0.2, ease: EASE_OUT }}
                    className="space-y-6"
                  >
                    {/* Format */}
                    <fieldset>
                      <legend className="mb-2.5 text-xs font-medium tracking-[0.08em] text-muted uppercase">
                        {COPY.booking.typeLabel}
                      </legend>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {COPY.booking.typeOptions.map((opt) => {
                          const active = direction === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setDirection(active ? '' : opt)}
                              className={`flex min-h-[48px] w-full items-center gap-2.5 border px-3.5 py-2.5 text-left text-[15px] leading-snug transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] sm:px-3 sm:text-[13px] ${
                                active
                                  ? 'border-brass/85 bg-brass/14 text-bone shadow-[inset_0_0_0_1px_rgba(181,149,99,0.22)]'
                                  : 'border-border-bark bg-forest-deep/70 text-bone/85 hover:border-brass/55 hover:text-bone'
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

                    {/* Size */}
                    <fieldset>
                      <legend className="mb-2.5 text-xs font-medium tracking-[0.08em] text-muted uppercase">
                        {COPY.booking.sizeLabel}
                      </legend>
                      <div className="grid grid-cols-3 gap-2">
                        {COPY.booking.sizeOptions.map((opt) => {
                          const active = size === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSize(active ? '' : opt.value)}
                              className={`flex min-h-[68px] flex-col items-center justify-center gap-0.5 border px-1.5 py-2.5 text-center transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] sm:px-2 ${
                                active
                                  ? 'border-brass/85 bg-brass/14 text-bone shadow-[inset_0_0_0_1px_rgba(181,149,99,0.22)]'
                                  : 'border-border-bark bg-forest-deep/70 text-bone/85 hover:border-brass/55 hover:text-bone'
                              }`}
                            >
                              <span className="text-[13px] leading-tight font-medium">
                                {opt.label}
                              </span>
                              <span
                                className={`text-[11px] leading-tight tabular-nums ${
                                  active ? 'text-bone/85' : 'text-sage'
                                }`}
                              >
                                {opt.range}
                              </span>
                              {opt.price && (
                                <span
                                  className={`text-[11px] leading-tight tabular-nums ${
                                    active ? 'text-brass' : 'text-muted'
                                  }`}
                                >
                                  {opt.price}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </m.div>
                )}

                {step === 1 && (
                  <m.div
                    key="step-1"
                    custom={stepDir}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: prefersReduced ? 0.05 : 0.2, ease: EASE_OUT }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-xs font-medium tracking-[0.08em] text-muted uppercase">
                          {COPY.booking.placementLabel}
                        </span>
                        <input
                          type="text"
                          value={placement}
                          onChange={(e) => setPlacement(e.target.value)}
                          placeholder={COPY.booking.placementPlaceholder}
                          enterKeyHint="next"
                          autoComplete="off"
                          className="min-h-[48px] w-full border border-border-bark bg-forest-deep/90 px-3.5 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-medium tracking-[0.08em] text-muted uppercase">
                          {COPY.booking.monthLabel}
                        </span>
                        <input
                          type="text"
                          value={timing}
                          onChange={(e) => setTiming(e.target.value)}
                          placeholder={COPY.booking.monthPlaceholder}
                          enterKeyHint="next"
                          autoComplete="off"
                          className="min-h-[48px] w-full border border-border-bark bg-forest-deep/90 px-3.5 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="mb-2 block text-xs font-medium tracking-[0.08em] text-muted uppercase">
                        {COPY.booking.noteLabel}
                      </span>
                      <textarea
                        rows={2}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={COPY.booking.notePlaceholder}
                        enterKeyHint="done"
                        className="min-h-[80px] w-full resize-none border border-border-bark bg-forest-deep/90 px-3.5 py-3 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
                      />
                    </label>
                  </m.div>
                )}

                {step === 2 && (
                  <m.div
                    key="step-2"
                    custom={stepDir}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: prefersReduced ? 0.05 : 0.2, ease: EASE_OUT }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="mb-2 text-xs font-medium tracking-[0.08em] text-muted uppercase">
                        {COPY.booking.previewLabel}
                      </p>
                      <pre className="whitespace-pre-wrap border border-border-bark/90 bg-forest-deep/90 p-4 font-sans text-sm leading-relaxed text-bone/92">
                        {assembledMessage}
                      </pre>
                      <p className="mt-2 text-xs text-sage">{COPY.booking.readyHint}</p>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleCopyAndOpenTelegram}
                        className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap border border-bone/30 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
                      >
                        <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                        <span>{COPY.booking.copyAndTelegram}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => copyMessage(true)}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-border-bark bg-forest-deep/75 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,color,transform] duration-150 hover:border-brass/70 active:scale-[0.98]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-brass" strokeWidth={1.8} />
                            <span>{COPY.booking.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{COPY.booking.copyNote}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step Footer Controls */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-brass/18 pt-5">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => goToStep(step - 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 text-xs font-medium tracking-[0.1em] text-muted uppercase transition-colors duration-150 hover:text-bone active:scale-[0.97]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{COPY.booking.stepBack}</span>
                </button>
              ) : (
                <span />
              )}

              {step < 2 && (
                <button
                  type="button"
                  onClick={() => goToStep(step + 1)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 border border-brass/65 bg-brass/14 px-6 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/22 active:scale-[0.97]"
                >
                  <span>
                    {step === 1 && !hasStep2Input ? COPY.booking.stepSkip : COPY.booking.stepNext}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

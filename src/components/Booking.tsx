import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Send, X } from 'lucide-react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import type { BookingReference } from '../data/works';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';
import { BotanicStepBar } from './BotanicStepBar';
import { BotanicalDrift } from './BotanicalDrift';
import { GothicCorners, LaceDivider } from './EngravedOrnaments';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface BookingProps {
  reference?: BookingReference | null;
  onClearReference?: () => void;
}

export function Booking({ reference = null, onClearReference }: BookingProps) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [stepDir, setStepDir] = useState(1);

  const [direction, setDirection] = useState('');
  const [size, setSize] = useState('');
  const [placement, setPlacement] = useState('');
  const [timing, setTiming] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);
  const [igToastOpen, setIgToastOpen] = useState(false);

  const copiedTimerRef = useRef<number | null>(null);
  const igToastTimerRef = useRef<number | null>(null);
  const autoDirectionRef = useRef<string | null>(null);
  const autoPlacementRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      if (igToastTimerRef.current !== null) {
        window.clearTimeout(igToastTimerRef.current);
      }
    };
  }, []);

  const referenceKey = reference ? `${reference.kind}:${reference.id}` : '';

  useEffect(() => {
    if (!reference) return;

    const targetFormat = reference.kind === 'flash' ? 'Готовый флеш' : 'Свой эскиз';
    setDirection((prev) => {
      if (!prev || prev === autoDirectionRef.current) {
        autoDirectionRef.current = targetFormat;
        return targetFormat;
      }
      return prev;
    });

    if (reference.placement) {
      const nextPlacement = reference.placement;
      setPlacement((prev) => {
        if (!prev.trim() || prev === autoPlacementRef.current) {
          autoPlacementRef.current = nextPlacement;
          return nextPlacement;
        }
        return prev;
      });
    }

    setStepDir(-1);
    setStep(0);
  }, [referenceKey, reference]);

  const handleClearReference = () => {
    if (autoPlacementRef.current && placement === autoPlacementRef.current) {
      setPlacement('');
      autoPlacementRef.current = null;
    }
    onClearReference?.();
  };

  const goToStep = (next: number) => {
    const clamped = Math.max(0, Math.min(COPY.booking.steps.length - 1, next));
    setStepDir(clamped >= step ? 1 : -1);
    setStep(clamped);
  };

  const assembledMessage = useMemo(() => {
    const lines: string[] = [COPY.booking.templateGreeting];
    if (reference) {
      const refLabel = reference.kind === 'flash' ? 'Флеш' : COPY.booking.templateReference;
      const refMeta = [reference.approxSize, reference.price].filter(Boolean).join(', ');
      const refValue = refMeta ? `«${reference.title}» (${refMeta})` : `«${reference.title}»`;
      lines.push(`${refLabel}: ${refValue}`);
    }
    if (direction) lines.push(`${COPY.booking.templateType}: ${direction}`);
    if (size) lines.push(`${COPY.booking.templateSize}: ${size}`);
    if (placement.trim()) lines.push(`${COPY.booking.templatePlacement}: ${placement.trim()}`);
    if (timing.trim()) lines.push(`${COPY.booking.templateWhen}: ${timing.trim()}`);
    if (details.trim()) lines.push(`${COPY.booking.templateDetails}: ${details.trim()}`);
    return lines.join('\n');
  }, [reference, direction, size, placement, timing, details]);

  const telegramDirectUrl = useMemo(() => {
    const base = SITE_CONFIG.socials.telegramUrl;
    const encoded = encodeURIComponent(assembledMessage);
    return `${base}?text=${encoded}`;
  }, [assembledMessage]);

  const copyMessage = async (shouldTrack = true) => {
    if (shouldTrack) {
      trackGoal('copy_booking_message');
    }

    const markCopied = () => {
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    };

    try {
      await navigator.clipboard.writeText(assembledMessage);
      markCopied();
    } catch {
      const el = document.createElement('textarea');
      el.value = assembledMessage;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      markCopied();
    }
  };

  const handleCopyAndOpenTelegram = async () => {
    trackGoal('click_telegram', { source: 'booking_builder' });
    await copyMessage(false);
    window.open(telegramDirectUrl, '_blank', 'noopener,noreferrer');
  };

  const handleInstagramWithTemplate = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackGoal('click_instagram', { source: 'booking' });
    await copyMessage(false);
    setIgToastOpen(true);
    if (igToastTimerRef.current !== null) {
      window.clearTimeout(igToastTimerRef.current);
    }
    igToastTimerRef.current = window.setTimeout(() => {
      setIgToastOpen(false);
    }, 3200);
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
  const referenceMetaLine = reference
    ? [reference.placement, reference.approxSize, reference.price].filter(Boolean).join(', ')
    : '';

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative overflow-hidden bg-forest-deep pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />

      {/* Feathered Museum Botanical Cutouts */}
      <BotanicalDrift
        src={REDESIGN_ASSETS.roseRedouteCutout.src}
        width={REDESIGN_ASSETS.roseRedouteCutout.width}
        height={REDESIGN_ASSETS.roseRedouteCutout.height}
        origin="bottom left"
        variant="slow"
        parallax={22}
        className="flora-feather-bl absolute -bottom-10 -left-12 z-0 w-40 opacity-24 sm:w-52 sm:opacity-28 lg:-bottom-14 lg:-left-16 lg:w-64 lg:opacity-30"
      />
      <BotanicalDrift
        src={REDESIGN_ASSETS.trailingVineArch.src}
        width={REDESIGN_ASSETS.trailingVineArch.width}
        height={REDESIGN_ASSETS.trailingVineArch.height}
        origin="top right"
        variant="alt"
        parallax={20}
        className="flora-feather-tr absolute top-6 -right-10 z-0 w-36 opacity-28 sm:top-12 sm:w-48 sm:opacity-34 lg:top-16 lg:-right-12 lg:w-56 lg:opacity-38"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Monumental Heading, Apothecary Trust Ledger & Direct Chat CTAs */}
          <div className="min-w-0 lg:col-span-5">
            <h2
              id="booking-heading"
              className="font-display text-4xl leading-[1.02] font-normal tracking-[-0.02em] text-bone sm:text-5xl lg:text-[3.75rem]"
            >
              {COPY.booking.heading}
            </h2>

            {/* Apothecary Hairline Trust Ledger */}
            <dl className="mt-6 divide-y divide-brass/16 border-t border-b border-brass/24 text-xs sm:text-[13px]">
              <div className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
                      Студия
                    </dt>
                    <dd className="mt-0.5 text-sm text-bone/92">
                      <span className="whitespace-nowrap">{SITE_CONFIG.studio.metro},</span>{' '}
                      <span className="whitespace-nowrap">{SITE_CONFIG.studio.streetAddress}</span>
                    </dd>
                  </div>
                  <a
                    href={SITE_CONFIG.studio.yandexMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_yandex_maps', { source: 'booking_ledger' })}
                    className="editorial-link min-h-[44px] shrink-0 text-xs text-brass transition-colors duration-150 hover:text-bone"
                  >
                    Яндекс Карты
                  </a>
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  Ориентир на скульптуру «Медведи»
                </p>
              </div>

              <div className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
                      Стоимость
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-bone tabular-nums">
                      {COPY.booking.startingPrice}
                    </dd>
                  </div>
                  <Link
                    to="/prices/"
                    className="editorial-link min-h-[44px] shrink-0 text-xs text-brass transition-colors duration-150 hover:text-bone"
                  >
                    {COPY.booking.pricesLinkLabel}
                  </Link>
                </div>
                <p className="mt-0.5 text-xs text-muted">{COPY.booking.prepaymentHint}</p>
              </div>

              <div className="py-3">
                <dt className="text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
                  Запись
                </dt>
                <dd className="mt-0.5 text-sm text-bone/92">
                  {COPY.booking.statusNote}, {COPY.booking.responseTime.toLowerCase()}
                </dd>
              </div>
            </dl>

            <div className="mt-7 space-y-3">
              <a
                href={telegramDirectUrl}
                onClick={() => trackGoal('click_telegram', { source: 'booking' })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-between border border-bone/35 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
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
                className="flex min-h-[54px] w-full items-center justify-between border border-brass/40 bg-bark-espresso/85 px-5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-bark-elevated active:scale-[0.98]"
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

          {/* Right: Candlelit Engraved Stationery Sanctuary */}
          <div className="engraved-frame relative min-w-0 bg-bark-espresso/92 p-5 shadow-[0_26px_64px_rgba(0,0,0,0.52)] sm:p-8 lg:col-span-7">
            <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />
            <GothicCorners className="text-brass/75" />

            <div className="relative z-10">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-normal text-bone sm:text-3xl">
                  {COPY.booking.builderTitle}
                </h3>
              </div>
              <LaceDivider className="mb-5 opacity-75" />

              {/* Pre-filled Reference Banner from Lightbox or Flash Shelf */}
              <AnimatePresence initial={false}>
                {reference && (
                  <m.div
                    key={referenceKey}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: prefersReduced ? 0.08 : 0.18, ease: EASE_OUT }}
                    className="mb-5 flex items-center justify-between gap-3 border border-brass/45 bg-forest-deep/85 p-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {reference.thumb && (
                        <img
                          src={reference.thumb}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 border border-brass/30 object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium tracking-[0.08em] text-brass uppercase">
                          {reference.kind === 'flash'
                            ? 'Выбран флеш'
                            : COPY.booking.referenceLabel}
                        </p>
                        <p className="truncate text-sm font-medium text-bone">{reference.title}</p>
                        {referenceMetaLine && (
                          <p className="truncate text-xs text-muted">{referenceMetaLine}</p>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearReference}
                      aria-label={COPY.booking.referenceClear}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-brass/30 bg-bark-espresso/85 text-muted transition-[border-color,color,transform] duration-150 hover:border-brass/80 hover:text-bone active:scale-[0.95]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </m.div>
                )}
              </AnimatePresence>

              {/* Procedural Botanical Vine Progress Bar */}
              <BotanicStepBar
                steps={COPY.booking.steps}
                currentStep={step}
                onStepSelect={goToStep}
              />

              {/* Step Viewport */}
              <div className="min-h-[250px] border-t border-brass/20 pt-6">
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
                                onClick={() => {
                                  autoDirectionRef.current = null;
                                  setDirection(active ? '' : opt);
                                }}
                                className={`flex min-h-[48px] w-full items-center gap-2.5 border px-3.5 py-2.5 text-left text-[15px] leading-snug transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] sm:px-3 sm:text-[13px] ${
                                  active
                                    ? 'border-brass/85 bg-brass/15 text-bone shadow-[inset_0_0_0_1px_rgba(197,163,106,0.22)]'
                                    : 'border-border-bark bg-forest-deep/80 text-bone/85 hover:border-brass/55 hover:text-bone'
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

                      {/* Size 4-Tier 2x2 Grid */}
                      <fieldset>
                        <legend className="mb-2.5 text-xs font-medium tracking-[0.08em] text-muted uppercase">
                          {COPY.booking.sizeLabel}
                        </legend>
                        <div className="grid grid-cols-2 gap-2.5">
                          {COPY.booking.sizeOptions.map((opt) => {
                            const active = size === opt.value;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSize(active ? '' : opt.value)}
                                className={`flex min-h-[82px] flex-col items-start justify-center gap-0.5 border px-3 py-2.5 text-left transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] sm:px-3.5 ${
                                  active
                                    ? 'border-brass/85 bg-brass/15 text-bone shadow-[inset_0_0_0_1px_rgba(197,163,106,0.22)]'
                                    : 'border-border-bark bg-forest-deep/80 text-bone/85 hover:border-brass/55 hover:text-bone'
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
                                <span className="mt-0.5 text-xs leading-tight font-medium text-brass tabular-nums">
                                  {opt.price}
                                </span>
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
                            onChange={(e) => {
                              autoPlacementRef.current = null;
                              setPlacement(e.target.value);
                            }}
                            placeholder={COPY.booking.placementPlaceholder}
                            enterKeyHint="next"
                            autoComplete="off"
                            className="min-h-[48px] w-full border border-border-bark bg-forest-deep/95 px-3.5 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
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
                            className="min-h-[48px] w-full border border-border-bark bg-forest-deep/95 px-3.5 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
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
                          className="min-h-[84px] w-full resize-none border border-border-bark bg-forest-deep/95 px-3.5 py-3 text-base leading-snug text-bone placeholder:text-sage/75 transition-colors duration-150 focus:border-brass focus:bg-forest-deep focus:ring-1 focus:ring-brass/35 focus:outline-none"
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
                        <pre className="whitespace-pre-wrap border border-border-bark/90 bg-forest-deep/95 p-4 font-sans text-sm leading-relaxed text-bone/92">
                          {assembledMessage}
                        </pre>
                        <p className="mt-2 text-xs text-sage">{COPY.booking.readyHint}</p>
                      </div>

                      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                        <button
                          type="button"
                          onClick={handleCopyAndOpenTelegram}
                          className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap border border-bone/35 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
                        >
                          <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                          <span>{COPY.booking.copyAndTelegram}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => copyMessage(true)}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap border border-border-bark bg-forest-deep/80 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,color,transform] duration-150 hover:border-brass/75 active:scale-[0.98]"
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
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-brass/20 pt-5">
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
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 border border-brass/65 bg-brass/15 px-6 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/24 active:scale-[0.97]"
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
      </div>

      {/* Accessible Non-Intrusive Instagram Clipboard Toast */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-4 z-[65] flex justify-center"
      >
        <AnimatePresence>
          {igToastOpen && (
            <m.div
              key="instagram-copied-toast"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.22, ease: EASE_OUT }}
              className="pointer-events-auto flex w-full max-w-sm items-center gap-3 border border-brass/55 bg-bark-espresso/96 px-4 py-3 text-xs leading-snug text-bone shadow-[0_18px_44px_rgba(0,0,0,0.58)] backdrop-blur-md sm:text-[13px]"
            >
              <Check className="h-4 w-4 shrink-0 text-brass" strokeWidth={2} aria-hidden="true" />
              <span>{COPY.booking.instagramCopiedToast}</span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

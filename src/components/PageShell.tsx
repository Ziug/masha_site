import type { ReactNode } from 'react';
import { ChevronRight, Send } from 'lucide-react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';
import { BotanicalDrift } from './BotanicalDrift';
import { GothicCorners, LaceTrim } from './EngravedOrnaments';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageShellProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
  /** Render the quiet bottom booking CTA band (default: true) */
  showBookingCta?: boolean;
  bookingCtaHeading?: string;
  bookingCtaText?: string;
  maxWidthClass?: string;
}

export function PageShell({
  title,
  subtitle,
  breadcrumbs,
  children,
  showBookingCta = true,
  bookingCtaHeading = 'Обсудить идею и записаться',
  bookingCtaText = 'Напишите в Telegram с примерным размером и местом, чтобы обсудить эскиз и свободные даты в Санкт-Петербурге у м. Достоевская.',
  maxWidthClass = 'max-w-5xl',
}: PageShellProps) {
  return (
    <div className="relative overflow-x-clip bg-forest-deep pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />

      {/* Atmospheric Museum Architectural Engraving Watermark (desktop only, ultra-subtle for WCAG contrast) */}
      <img
        src={REDESIGN_ASSETS.piranesiGothicArchPlate.src}
        alt=""
        width={REDESIGN_ASSETS.piranesiGothicArchPlate.width}
        height={REDESIGN_ASSETS.piranesiGothicArchPlate.height}
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="engraving-mask-fade pointer-events-none absolute top-14 right-0 z-0 hidden w-[34rem] opacity-[0.07] select-none mix-blend-screen lg:block"
      />

      {/* Quiet Feathered Margin Botanicals */}
      <BotanicalDrift
        src={REDESIGN_ASSETS.trailingVineArch.src}
        width={REDESIGN_ASSETS.trailingVineArch.width}
        height={REDESIGN_ASSETS.trailingVineArch.height}
        origin="top right"
        variant="alt"
        parallax={18}
        className="flora-feather-tr absolute top-14 -right-12 z-0 hidden w-44 opacity-36 md:block lg:w-56"
      />
      <BotanicalDrift
        src={REDESIGN_ASSETS.fernBradburyCutout.src}
        width={REDESIGN_ASSETS.fernBradburyCutout.width}
        height={REDESIGN_ASSETS.fernBradburyCutout.height}
        origin="bottom left"
        variant="slow"
        parallax={20}
        className="flora-feather-bl absolute -bottom-10 -left-14 z-0 hidden w-48 opacity-24 lg:block lg:w-56"
      />

      <div className={`relative z-10 mx-auto w-full ${maxWidthClass} px-5 sm:px-8`}>
        {/* Engraved Breadcrumb Navigation */}
        <nav aria-label="Хлебные крошки" className="mb-5 sm:mb-7">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs tracking-[0.04em] text-muted">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-brass/65"
                      strokeWidth={1.5}
                    />
                  )}
                  {crumb.to && !isLast ? (
                    <Link
                      to={crumb.to}
                      className="editorial-link min-h-[44px] text-muted transition-colors duration-150 hover:text-bone"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className="inline-flex min-h-[44px] items-center text-bone/90"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Subpage Heading */}
        <header className="mb-10 border-b border-brass/22 pb-8 sm:mb-14 sm:pb-10">
          <h1 className="font-display text-4xl leading-[1.03] font-normal tracking-[-0.02em] text-bone sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {subtitle}
            </p>
          )}
        </header>

        {/* Main Page Content */}
        <div className="min-w-0">{children}</div>

        {/* Bottom Candlelit Booking Sanctuary CTA */}
        {showBookingCta && (
          <section aria-label="Запись на сеанс" className="mt-16 sm:mt-24">
            <LaceTrim className="mb-10 opacity-75 sm:mb-12" />
            <div className="engraved-frame relative bg-bark-espresso/92 p-6 shadow-[0_24px_56px_rgba(0,0,0,0.48)] sm:p-10">
              <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />
              <GothicCorners className="text-brass/75" />
              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-display text-3xl font-normal text-bone sm:text-4xl">
                    {bookingCtaHeading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{bookingCtaText}</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <a
                    href={SITE_CONFIG.socials.telegramUrl}
                    onClick={() => trackGoal('click_telegram', { source: 'page_shell_cta' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-bone/35 bg-bone px-6 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>Написать в Telegram</span>
                  </a>
                  <Link
                    to="/#booking"
                    className="inline-flex min-h-[50px] items-center justify-center border border-brass/50 bg-forest-deep/80 px-6 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.98]"
                  >
                    Собрать сообщение
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

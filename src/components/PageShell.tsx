import type { ReactNode } from 'react';
import { ChevronRight, Send } from 'lucide-react';
import autumnIvyBranch from '../assets/flora/autumn_ivy_branch.webp';
import floweringGreenVine from '../assets/flora/flowering_green_vine.webp';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { BotanicalDrift } from './BotanicalDrift';
import { EngravedCorners, LaceDivider } from './EngravedOrnaments';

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
  bookingCtaText = 'Напишите в Telegram с примерным размером и местом, чтобы обсудить эскиз и свободные даты в Санкт-Петербурге.',
  maxWidthClass = 'max-w-5xl',
}: PageShellProps) {
  return (
    <div className="relative overflow-x-clip bg-forest-deep pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div aria-hidden="true" className="candlelight-glow pointer-events-none absolute inset-0" />

      {/* Quiet margin botanicals (desktop/tablet only so mobile stays crisp with zero overflow) */}
      <BotanicalDrift
        src={floweringGreenVine}
        width={438}
        height={569}
        origin="top right"
        variant="alt"
        parallax={18}
        className="absolute top-12 -right-12 z-0 hidden w-44 opacity-40 md:block lg:w-56"
      />
      <BotanicalDrift
        src={autumnIvyBranch}
        width={369}
        height={676}
        origin="bottom left"
        variant="slow"
        parallax={20}
        className="absolute -bottom-10 -left-14 z-0 hidden w-44 opacity-35 lg:block lg:w-52"
      />

      <div className={`relative z-10 mx-auto w-full ${maxWidthClass} px-5 sm:px-8`}>
        {/* Engraved Breadcrumb Navigation */}
        <nav aria-label="Хлебные крошки" className="mb-7 sm:mb-9">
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
                      className="editorial-link py-1 text-muted transition-colors duration-150 hover:text-bone"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined} className="py-1 text-bone/90">
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Subpage Heading */}
        <header className="mb-10 border-b border-brass/20 pb-8 sm:mb-14 sm:pb-10">
          <h1 className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.015em] text-bone sm:text-5xl lg:text-[3.5rem]">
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

        {/* Bottom Booking CTA Band */}
        {showBookingCta && (
          <section aria-label="Запись на сеанс" className="mt-16 sm:mt-24">
            <LaceDivider className="mb-12 sm:mb-14" />
            <div className="engraved-frame relative bg-bark-espresso/85 p-6 shadow-[0_20px_48px_rgba(0,0,0,0.36)] sm:p-10">
              <EngravedCorners className="text-brass/60" />
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-display text-3xl font-normal text-bone sm:text-4xl">
                    {bookingCtaHeading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{bookingCtaText}</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <a
                    href={SITE_CONFIG.socials.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-bone/30 bg-bone px-6 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>Написать в Telegram</span>
                  </a>
                  <Link
                    to="/#booking"
                    className="inline-flex min-h-[50px] items-center justify-center border border-brass/45 bg-forest-deep/70 px-6 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.98]"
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

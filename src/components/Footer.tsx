import { MapPin } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.webp';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { STYLE_LINKS } from '../routes';

const SECTION_LINKS = [
  { to: '/works/', label: 'Работы' },
  { to: '/prices/', label: 'Цены' },
  { to: '/care/', label: 'Уход' },
  { to: '/about/', label: 'О мастере' },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-brass/18 bg-forest-deep pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] sm:py-12 sm:pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-8">
          {/* Brand Colophon & Location */}
          <div className="border-b border-brass/14 pb-6 md:col-span-4 md:border-b-0 md:pb-0">
            <Link to="/" className="stamp-mark inline-flex items-center gap-3">
              <img
                src={fishBone}
                alt=""
                className="h-7 w-auto object-contain opacity-90 select-none"
                width={58}
                height={28}
              />
              <span className="font-display text-lg text-bone">{SITE_CONFIG.artistName}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {SITE_CONFIG.city}, {SITE_CONFIG.studio.streetAddress}
            </p>
            <a
              href={SITE_CONFIG.studio.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-xs text-sage transition-colors hover:text-bone"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
              <span>{SITE_CONFIG.studio.spaceName}</span>
            </a>
          </div>

          {/* Mobile 2-Column Nav Grid (Sections + Styles side-by-side) */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 md:contents">
            {/* Site Sections */}
            <div className="md:col-span-3">
              <p className="mb-2.5 text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
                Разделы
              </p>
              <ul className="space-y-0.5 text-sm text-muted">
                {SECTION_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="editorial-link min-h-[38px] transition-colors hover:text-bone"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Styles */}
            <div className="md:col-span-3">
              <p className="mb-2.5 text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
                Стили
              </p>
              <ul className="space-y-0.5 text-sm text-muted">
                {STYLE_LINKS.map((style) => (
                  <li key={style.slug}>
                    <Link
                      to={style.path}
                      className="editorial-link min-h-[38px] transition-colors hover:text-bone"
                    >
                      {style.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Socials — Horizontal row on mobile, clean column on desktop */}
          <div className="border-t border-brass/14 pt-5 md:col-span-2 md:border-t-0 md:pt-0">
            <p className="mb-2.5 text-[11px] font-medium tracking-[0.1em] text-sage uppercase">
              Связь
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted md:flex-col md:gap-0 md:space-y-0.5">
              <li>
                <a
                  href={SITE_CONFIG.socials.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[38px] transition-colors hover:text-bone"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[38px] transition-colors hover:text-bone"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.studio.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[38px] transition-colors hover:text-bone"
                >
                  Яндекс Карты
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Legal Line */}
        <div className="mt-7 flex flex-col gap-3 border-t border-brass/14 pt-5 text-xs text-muted sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:order-2">
            <Link to="/terms/" className="editorial-link min-h-[36px] transition-colors hover:text-bone">
              Правила записи
            </Link>
            <Link to="/privacy/" className="editorial-link min-h-[36px] transition-colors hover:text-bone">
              Конфиденциальность
            </Link>
          </div>
          <p className="text-sage sm:order-1">
            {SITE_CONFIG.artistName}, {SITE_CONFIG.city}
          </p>
        </div>
      </div>
    </footer>
  );
}

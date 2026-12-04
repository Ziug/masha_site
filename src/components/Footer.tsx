import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { PLACEMENT_LINKS, STYLE_LINKS } from '../routes';
import { trackGoal } from '../utils/analytics';
import { LaceTrim, WaxSealStamp } from './EngravedOrnaments';

const SECTION_LINKS = [
  { to: '/works/', label: 'Работы' },
  { to: '/prices/', label: 'Цены' },
  { to: '/care/', label: 'Уход' },
  { to: '/guides/', label: 'Гид' },
  { to: '/about/', label: 'О мастере' },
  { to: '/contacts/', label: 'Контакты' },
] as const;

export function Footer() {
  const hasChannel = Boolean(SITE_CONFIG.socials.telegramChannelUrl);

  return (
    <footer className="relative overflow-hidden bg-forest-deep pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] sm:pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
      {/* Repeating Victorian Lace Crown */}
      <LaceTrim className="opacity-75" />

      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Column 1: Monumental Wax-Seal Colophon & Studio */}
          <div className="border-b border-brass/16 pb-7 md:col-span-4 md:border-b-0 md:pb-0">
            <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
              Студия
            </p>
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.brandName} — тату-мастер ${SITE_CONFIG.artistName}`}
              className="group inline-flex min-h-[44px] items-center gap-4"
            >
              <WaxSealStamp size="lg" className="shrink-0 transition-transform duration-200 group-active:scale-[0.96]" />
              <span className="block">
                <span className="font-display block text-2xl leading-none text-bone">
                  {SITE_CONFIG.brandMarkText}
                  <span className="sr-only"> — тату-мастер {SITE_CONFIG.artistName}</span>
                </span>
                <span className="mt-1.5 block text-xs text-muted">
                  {SITE_CONFIG.city}, {SITE_CONFIG.studio.metro}
                </span>
              </span>
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              {SITE_CONFIG.studio.streetAddress}, приватная работа один на один
              <span className="mt-1 block text-muted/85">
                м. Достоевская, Владимирская, Лиговский проспект
              </span>
            </p>

            <a
              href={SITE_CONFIG.studio.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGoal('click_yandex_maps', { source: 'footer_address' })}
              className="editorial-link mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-xs text-brass transition-colors duration-150 hover:text-bone"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
              <span>{SITE_CONFIG.studio.spaceName}</span>
            </a>
          </div>

          {/* Columns 2 & 3: Sections + Styles side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 md:contents">
            <div className="md:col-span-3">
              <p className="mb-2 text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
                Разделы
              </p>
              <ul className="space-y-0 text-sm text-muted">
                {SECTION_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="mb-2 text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
                Стили
              </p>
              <ul className="space-y-0 text-sm text-muted">
                {STYLE_LINKS.map((style) => (
                  <li key={style.slug}>
                    <Link
                      to={style.path}
                      className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                    >
                      {style.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="border-t border-brass/16 pt-6 md:col-span-2 md:border-t-0 md:pt-0">
            <p className="mb-2 text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
              Связь
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-0 text-sm text-muted md:flex-col md:gap-0">
              <li>
                <a
                  href={SITE_CONFIG.socials.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGoal('click_telegram', { source: 'footer' })}
                  className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                >
                  Telegram
                </a>
              </li>
              {hasChannel && (
                <li>
                  <a
                    href={SITE_CONFIG.socials.telegramChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_telegram_channel', { source: 'footer' })}
                    className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                  >
                    Канал с флешами
                  </a>
                </li>
              )}
              <li>
                <a
                  href={SITE_CONFIG.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGoal('click_instagram', { source: 'footer' })}
                  className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.studio.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGoal('click_yandex_maps', { source: 'footer' })}
                  className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
                >
                  Яндекс Карты
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Placements Row («По зонам тела») */}
        <div className="mt-8 border-t border-brass/16 pt-4 lg:mt-10 lg:pt-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-0 text-xs">
            <span className="inline-flex min-h-[44px] items-center text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
              По зонам тела
            </span>
            {PLACEMENT_LINKS.map((place) => (
              <Link
                key={place.slug}
                to={place.path}
                className="editorial-link min-h-[44px] text-muted transition-colors duration-150 hover:text-bone"
              >
                {place.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Quiet Bottom Legal Line */}
        <div className="mt-2 border-t border-brass/16 pt-4 text-xs text-muted lg:pt-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-0">
            <Link
              to="/terms/"
              className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
            >
              Правила записи
            </Link>
            <Link
              to="/privacy/"
              className="editorial-link min-h-[44px] transition-colors duration-150 hover:text-bone"
            >
              Конфиденциальность
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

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
    <footer className="border-t border-brass/18 bg-forest-deep py-12 pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Colophon */}
          <div className="md:col-span-4">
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
              {SITE_CONFIG.city}, {SITE_CONFIG.studioNote}
            </p>
          </div>

          {/* Site Sections */}
          <div className="md:col-span-3">
            <p className="mb-3 text-xs font-medium tracking-[0.08em] text-sage uppercase">
              Разделы
            </p>
            <ul className="space-y-1.5 text-sm text-muted">
              {SECTION_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="editorial-link min-h-[36px] transition-colors hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Styles */}
          <div className="md:col-span-3">
            <p className="mb-3 text-xs font-medium tracking-[0.08em] text-sage uppercase">
              Стили
            </p>
            <ul className="space-y-1.5 text-sm text-muted">
              {STYLE_LINKS.map((style) => (
                <li key={style.slug}>
                  <Link
                    to={style.path}
                    className="editorial-link min-h-[36px] transition-colors hover:text-bone"
                  >
                    {style.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Legal */}
          <div className="md:col-span-2">
            <p className="mb-3 text-xs font-medium tracking-[0.08em] text-sage uppercase">
              Связь
            </p>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>
                <a
                  href={SITE_CONFIG.socials.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[36px] transition-colors hover:text-bone"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[36px] transition-colors hover:text-bone"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Legal Line */}
        <div className="mt-10 flex flex-col gap-3 border-t border-brass/14 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.artistName}, {SITE_CONFIG.city}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/terms/" className="editorial-link min-h-[36px] transition-colors hover:text-bone">
              Правила записи
            </Link>
            <Link to="/privacy/" className="editorial-link min-h-[36px] transition-colors hover:text-bone">
              Конфиденциальность
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

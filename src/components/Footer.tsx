import { ArrowUp } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.png';
import { SITE_CONFIG, type Dictionary, type Locale } from '../config/siteConfig';

interface FooterProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  t: Dictionary;
}

export function Footer({ locale, onToggleLocale, t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}
      className="border-t border-border-moss/70 bg-forest-deep pt-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 pb-10 md:flex-row md:items-end">
          {/* Left: Linocut Fish Colophon Stamp */}
          <div className="max-w-sm">
            <img
              src={fishBone}
              alt=""
              aria-hidden="true"
              className="stamp-mark h-10 w-auto opacity-90"
            />
            <p className="mt-4 font-serif text-xl font-light text-bone">
              {SITE_CONFIG.artistName}
            </p>
            <p className="mt-1 text-sm font-light text-muted">
              {t.footer.colophon}
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-sage uppercase">
              {SITE_CONFIG.city[locale]}
            </p>
            <p className="mt-0.5 text-xs font-light text-muted">
              {SITE_CONFIG.studioNote[locale]}
            </p>
          </div>

          {/* Right: Socials, Locale & Back to Top */}
          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.15em] uppercase">
              <a
                href={SITE_CONFIG.socials.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[44px] text-bone/90 hover:text-bone"
              >
                Telegram
              </a>
              <a
                href={SITE_CONFIG.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[44px] text-bone/90 hover:text-bone"
              >
                Instagram
              </a>
              <a
                href="#top"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sage transition-colors hover:text-bone"
              >
                <span>{t.footer.backToTop}</span>
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <div className="flex items-center gap-6 text-xs text-sage">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em]">
                <button
                  type="button"
                  onClick={() => onToggleLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`min-h-[44px] min-w-[36px] ${
                    locale === 'en'
                      ? 'text-bone underline decoration-brass/70 underline-offset-4'
                      : 'text-sage hover:text-bone/80'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLocale('ru')}
                  aria-pressed={locale === 'ru'}
                  className={`min-h-[44px] min-w-[36px] ${
                    locale === 'ru'
                      ? 'text-bone underline decoration-brass/70 underline-offset-4'
                      : 'text-sage hover:text-bone/80'
                  }`}
                >
                  RU
                </button>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                © {year} {SITE_CONFIG.brandMarkText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

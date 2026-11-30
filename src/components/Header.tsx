import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.png';
import { SITE_CONFIG, type Dictionary, type Locale } from '../config/siteConfig';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  t: Dictionary;
}

export function Header({ locale, onToggleLocale, t }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '#works', label: t.nav.works },
    { href: '#approach', label: t.nav.approach },
    { href: '#care', label: t.nav.care },
    { href: '#booking', label: t.nav.book },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-forest-card focus:px-4 focus:py-2 focus:text-sm focus:text-bone focus:ring-1 focus:ring-brass"
      >
        {t.nav.skipToContent}
      </a>

      <header
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-border-moss/80 bg-forest-deep/90 backdrop-blur-md'
            : 'border-b border-transparent bg-forest-deep/40 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Left: Hand-carved linocut fish mark + wordmark */}
          <a
            href="#top"
            className="group flex min-h-[44px] items-center gap-2.5 pr-2 text-bone"
            aria-label={`${SITE_CONFIG.artistName}, ${t.footer.backToTop}`}
          >
            <img
              src={fishBone}
              alt=""
              aria-hidden="true"
              className="stamp-mark h-7 w-auto sm:h-8"
            />
            <span className="font-mono text-[11px] tracking-[0.2em] text-bone/90 uppercase">
              {SITE_CONFIG.brandMarkText}
            </span>
          </a>

          {/* Desktop Nav (4 links max + quiet EN RU toggle) */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="editorial-link min-h-[44px] px-1 text-[13px] tracking-[0.04em] text-bone/85 transition-colors hover:text-bone"
              >
                {link.label}
              </a>
            ))}

            <div
              role="group"
              aria-label="Language"
              className="ml-2 flex items-center gap-2 border-l border-border-moss pl-4 font-mono text-[11px] tracking-[0.14em]"
            >
              <button
                type="button"
                onClick={() => onToggleLocale('en')}
                aria-pressed={locale === 'en'}
                className={`min-h-[44px] min-w-[32px] px-1 transition-colors ${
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
                className={`min-h-[44px] min-w-[32px] px-1 transition-colors ${
                  locale === 'ru'
                    ? 'text-bone underline decoration-brass/70 underline-offset-4'
                    : 'text-sage hover:text-bone/80'
                }`}
              >
                RU
              </button>
            </div>
          </nav>

          {/* Mobile: Direct Book pill + compact Menu trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#booking"
              className="inline-flex min-h-[44px] items-center border border-border-moss bg-forest-card/85 px-3.5 font-mono text-[11px] tracking-[0.14em] text-bone uppercase transition-colors active:bg-bark-elevated"
            >
              {t.nav.book}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={t.nav.menu}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-moss/70 text-bone/90 transition-colors active:bg-forest-card"
            >
              <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.25 }}
            style={{
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-forest-deep/98 px-6 py-5 backdrop-blur-md md:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={fishBone} alt="" aria-hidden="true" className="h-7 w-auto" />
                <span className="font-mono text-[11px] tracking-[0.2em] text-bone/90 uppercase">
                  {SITE_CONFIG.brandMarkText}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t.nav.close}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-moss text-bone"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-auto flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[56px] items-baseline gap-4 border-b border-border-moss/50 py-3 font-serif text-3xl font-light text-bone transition-colors active:text-brass"
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-sage">
                    0{i + 1}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-border-moss/60 pt-4">
              <span className="font-mono text-[11px] tracking-[0.14em] text-sage uppercase">
                {SITE_CONFIG.city[locale]}
              </span>
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em]">
                <button
                  type="button"
                  onClick={() => onToggleLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`min-h-[44px] min-w-[44px] ${
                    locale === 'en'
                      ? 'text-bone underline decoration-brass/70 underline-offset-4'
                      : 'text-sage'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLocale('ru')}
                  aria-pressed={locale === 'ru'}
                  className={`min-h-[44px] min-w-[44px] ${
                    locale === 'ru'
                      ? 'text-bone underline decoration-brass/70 underline-offset-4'
                      : 'text-sage'
                  }`}
                >
                  RU
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

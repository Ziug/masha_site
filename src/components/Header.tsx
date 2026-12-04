import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ExternalLink, Menu, Send, X } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.webp';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import { Link, usePathname } from '../router';
import { STYLE_LINKS } from '../routes';
import { trackGoal } from '../utils/analytics';
import { LaceTrim } from './EngravedOrnaments';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const NAV_LINKS = [
  { to: '/works/', label: COPY.nav.works },
  { to: '/prices/', label: 'Цены' },
  { to: '/care/', label: 'Уход' },
  { to: '/guides/', label: 'Гид' },
  { to: '/about/', label: 'О мастере' },
  { to: '/contacts/', label: 'Контакты' },
] as const;

export interface HeaderProps {
  /** On the homepage, the fish starts in the Hero arch and swims into the navbar on scroll */
  fishDocked?: boolean;
}

export function Header({ fishDocked = true }: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const showNavFish = !isHome || fishDocked;
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Body scroll lock, Escape-to-close, and clean focus restoration
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to: string) =>
    pathname === to ||
    (to === '/works/' && (pathname.startsWith('/styles/') || pathname.startsWith('/mesta/'))) ||
    (to === '/guides/' && pathname.startsWith('/guides/'));

  const handleCloseDrawer = () => {
    setMenuOpen(false);
    toggleBtnRef.current?.focus();
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color] duration-200 ${
          scrolled
            ? 'border-b border-brass/18 bg-forest-deep/82 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-forest-deep/75 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.brandName} — тату-мастер ${SITE_CONFIG.artistName}`}
            className="stamp-mark inline-flex min-h-[44px] shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <span
              id="nav-fish-slot"
              className="inline-flex h-7 w-[58px] shrink-0 items-center justify-center"
            >
              <img
                src={fishBone}
                alt=""
                className={`h-7 w-[58px] object-contain select-none ${
                  prefersReduced ? 'transition-opacity duration-200' : ''
                } ${showNavFish ? 'opacity-100' : 'opacity-0'}`}
                width={58}
                height={28}
                fetchPriority="high"
              />
            </span>
            <span
              className="font-display text-lg tracking-[0.04em] text-bone will-change-transform"
              style={
                isHome
                  ? {
                      transform:
                        'translate3d(calc((1 - var(--nav-fish-reveal, 0)) * -68px), 0, 0)',
                    }
                  : undefined
              }
            >
              {SITE_CONFIG.brandMarkText}
              <span className="sr-only"> — тату-мастер {SITE_CONFIG.artistName}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Основная навигация" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`editorial-link min-h-[44px] text-sm tracking-[0.04em] transition-colors duration-150 ${
                    active ? 'text-brass' : 'text-bone/80 hover:text-bone'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/#booking"
              className="inline-flex min-h-[44px] items-center border border-brass/45 bg-bark-espresso/65 px-4.5 text-xs font-medium tracking-[0.13em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-bark-elevated active:scale-[0.97]"
            >
              {COPY.nav.booking}
            </Link>
          </nav>

          {/* Mobile Controls: Compact Booking CTA + Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/#booking"
              className="inline-flex min-h-[44px] items-center border border-brass/45 bg-bark-espresso/65 px-3.5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-bark-elevated active:scale-[0.97]"
            >
              {COPY.nav.booking}
            </Link>
            <button
              ref={toggleBtnRef}
              type="button"
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center border border-brass/35 bg-forest-card/65 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/75 active:scale-[0.95]"
            >
              <Menu className="h-4.5 w-4.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Theatrical Full-Screen 100dvh Nocturnal Herbarium Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильная навигация"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.24, ease: EASE_OUT }}
            className="fixed inset-0 z-[60] flex h-[100dvh] flex-col justify-between overflow-y-auto overscroll-contain bg-forest-deep/98 backdrop-blur-md md:hidden"
          >
            {/* Subtle Candlelight & Botanical Engraving Watermark */}
            <div aria-hidden="true" className="candlelight-glow pointer-events-none fixed inset-0" />
            <img
              src={REDESIGN_ASSETS.belladonnaEngraving.src}
              alt=""
              width={REDESIGN_ASSETS.belladonnaEngraving.width}
              height={REDESIGN_ASSETS.belladonnaEngraving.height}
              aria-hidden="true"
              className="engraving-mask-fade pointer-events-none fixed right-[-2rem] bottom-16 z-0 w-60 opacity-[0.13] select-none mix-blend-screen"
            />

            {/* Top Drawer Header + Museum Lace Trim */}
            <div className="relative z-10 pt-[env(safe-area-inset-top,0px)]">
              <div className="flex h-16 items-center justify-between px-4">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  aria-label={`${SITE_CONFIG.brandName} — тату-мастер ${SITE_CONFIG.artistName}`}
                  className="stamp-mark inline-flex min-h-[44px] items-center gap-2.5"
                >
                  <img
                    src={fishBone}
                    alt=""
                    className="h-7 w-auto object-contain select-none"
                    width={58}
                    height={28}
                  />
                  <span className="font-display text-lg tracking-[0.04em] text-bone">
                    {SITE_CONFIG.brandMarkText}
                    <span className="sr-only"> — тату-мастер {SITE_CONFIG.artistName}</span>
                  </span>
                </Link>

                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Закрыть меню"
                  onClick={handleCloseDrawer}
                  className="inline-flex h-11 w-11 items-center justify-center border border-brass/40 bg-bark-espresso/75 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass active:scale-[0.95]"
                >
                  <X className="h-4.5 w-4.5" strokeWidth={1.6} />
                </button>
              </div>
              <LaceTrim className="opacity-75" />
            </div>

            {/* Monumental Display Links & Styles */}
            <nav aria-label="Разделы сайта" className="relative z-10 flex-1 px-6 py-6">
              <ul className="flex flex-col divide-y divide-brass/14 border-b border-brass/14">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`font-display flex min-h-[56px] items-center justify-between text-3xl leading-tight tracking-[-0.01em] transition-colors duration-150 ${
                          active ? 'text-brass' : 'text-bone hover:text-brass'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rotate-45 border border-brass bg-burgundy"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-sage uppercase">
                  Направления
                </p>
                <div className="flex flex-wrap gap-2">
                  {STYLE_LINKS.map((style) => (
                    <Link
                      key={style.slug}
                      to={style.path}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex min-h-[44px] items-center border border-brass/30 bg-forest-card/70 px-3.5 text-xs tracking-[0.05em] text-bone/90 transition-[border-color,color,transform] duration-150 hover:border-brass hover:text-bone active:scale-[0.97]"
                    >
                      {style.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Bottom Quick Contact Bar */}
            <div className="relative z-10 border-t border-brass/18 bg-bark-espresso/88 px-6 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]">
              <p className="mb-3 text-xs text-muted">
                {SITE_CONFIG.city}, {SITE_CONFIG.studio.metro}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.socials.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackGoal('click_telegram', { source: 'mobile_drawer' });
                    setMenuOpen(false);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-bone/30 bg-bone px-3 text-xs font-medium tracking-[0.1em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.97]"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span>Telegram</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackGoal('click_instagram', { source: 'mobile_drawer' });
                    setMenuOpen(false);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-brass/45 bg-forest-deep/80 px-3 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass active:scale-[0.97]"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import fishBone from '../assets/logo-fish-bone.webp';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import { Link, usePathname } from '../router';
import { STYLE_LINKS } from '../routes';

const NAV_LINKS = [
  { to: '/works/', label: COPY.nav.works },
  { to: '/prices/', label: 'Цены' },
  { to: '/care/', label: 'Уход' },
  { to: '/about/', label: 'О мастере' },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isActive = (to: string) =>
    pathname === to || (to === '/works/' && pathname.startsWith('/styles/'));

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-brass/18 bg-forest-deep/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          to="/"
          aria-label={SITE_CONFIG.artistName}
          className="stamp-mark inline-flex min-h-[44px] shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <img
            src={fishBone}
            alt=""
            className="h-7 w-auto object-contain select-none"
            width={58}
            height={28}
            fetchPriority="high"
          />
          <span className="font-display text-lg tracking-[0.04em] text-bone">
            {SITE_CONFIG.brandMarkText}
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
                  active ? 'text-bone' : 'text-bone/80 hover:text-bone'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/#booking"
            className="inline-flex min-h-[40px] items-center border border-brass/40 bg-forest-card/55 px-4 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.97]"
          >
            {COPY.nav.booking}
          </Link>
        </nav>

        {/* Mobile Controls: Compact Booking CTA + Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/#booking"
            className="inline-flex min-h-[40px] items-center border border-brass/40 bg-forest-card/55 px-3.5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.97]"
          >
            {COPY.nav.booking}
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center border border-brass/30 bg-forest-card/50 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-brass/70 active:scale-[0.95]"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-4.5 w-4.5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Мобильная навигация"
          className="border-t border-brass/18 bg-forest-deep/98 px-5 py-5 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-brass/12">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between text-base tracking-[0.03em] transition-colors ${
                      active ? 'text-brass' : 'text-bone/90 hover:text-bone'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-brass/15 pt-4">
            <p className="mb-2.5 text-xs tracking-[0.08em] text-muted uppercase">Стили</p>
            <div className="flex flex-wrap gap-2">
              {STYLE_LINKS.map((style) => (
                <Link
                  key={style.slug}
                  to={style.path}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[38px] items-center border border-border-moss bg-forest-card/55 px-3 text-xs tracking-[0.04em] text-bone/85 transition-colors hover:border-brass/60 hover:text-bone"
                >
                  {style.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

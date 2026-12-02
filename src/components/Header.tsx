import { useEffect, useState } from 'react';
import fishBone from '../assets/logo-fish-bone.webp';
import { COPY, SITE_CONFIG } from '../config/siteConfig';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-200 ${
        scrolled
          ? 'border-b border-brass/18 bg-forest-deep/88 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label={SITE_CONFIG.artistName}
          className="stamp-mark inline-flex min-h-[44px] items-center gap-3"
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
        </a>

        <nav aria-label="Навигация" className="flex items-center gap-6 sm:gap-8">
          <a
            href="#works"
            className="editorial-link min-h-[44px] text-sm tracking-[0.04em] text-bone/85 transition-colors duration-150 hover:text-bone"
          >
            {COPY.nav.works}
          </a>
          <a
            href="#booking"
            className="inline-flex min-h-[40px] items-center border border-brass/40 bg-forest-card/55 px-4 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/80 hover:bg-forest-card active:scale-[0.97]"
          >
            {COPY.nav.booking}
          </a>
        </nav>
      </div>
    </header>
  );
}

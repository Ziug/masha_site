import fishBone from '../assets/logo-fish-bone.webp';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-brass/18 bg-forest-deep py-12 pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <a href="#top" className="stamp-mark inline-flex items-center gap-3">
          <img
            src={fishBone}
            alt=""
            className="h-7 w-auto object-contain opacity-90 select-none"
            width={58}
            height={28}
          />
          <span className="font-display text-lg text-bone">{SITE_CONFIG.artistName}</span>
          <span className="text-xs text-muted">{SITE_CONFIG.city}</span>
        </a>

        <div className="flex items-center gap-6 text-xs tracking-[0.06em] text-muted">
          <a
            href={SITE_CONFIG.socials.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] hover:text-bone"
          >
            Telegram
          </a>
          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] hover:text-bone"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Link } from '../router';

const STORAGE_KEY = 'mashket_cookie_notice_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== 'accepted') {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  };

  return (
    <aside
      aria-label="Уведомление о файлах cookie"
      className="fixed right-3 bottom-3 left-3 z-50 mx-auto max-w-2xl border border-brass/35 bg-bark-espresso/95 px-4 py-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.52)] backdrop-blur-md sm:right-6 sm:bottom-5 sm:left-6 sm:px-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <p className="text-xs leading-relaxed text-bone/90 sm:text-[13px]">
          Мы используем файлы cookie и Яндекс.Метрику для улучшения работы сайта.{' '}
          <Link
            to="/privacy/"
            className="editorial-link text-brass transition-colors duration-150 hover:text-bone"
          >
            Подробнее
          </Link>
        </p>
        <button
          type="button"
          onClick={handleAccept}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-brass/55 bg-forest-deep/85 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.98]"
        >
          Понятно
        </button>
      </div>
    </aside>
  );
}

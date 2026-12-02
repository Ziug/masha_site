declare global {
  interface Window {
    ym?: (id: number, action: string, ...args: unknown[]) => void;
  }
}

export const YANDEX_METRIKA_ID = 114832302;

export type AnalyticsGoal =
  | 'open_lightbox'
  | 'book_similar_from_lightbox'
  | 'click_telegram'
  | 'click_instagram'
  | 'click_telegram_channel'
  | 'copy_booking_message'
  | 'view_prices'
  | 'click_yandex_maps'
  | 'click_flash_book';

export type AnalyticsParams = Record<string, string | number | boolean>;

/**
 * Safely triggers a Yandex.Metrika goal in browser environments.
 * No-op during SSR/prerendering or if the counter script is unavailable.
 */
export function trackGoal(goal: AnalyticsGoal, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  try {
    if (params) {
      window.ym?.(YANDEX_METRIKA_ID, 'reachGoal', goal, params);
    } else {
      window.ym?.(YANDEX_METRIKA_ID, 'reachGoal', goal);
    }
  } catch {
    // Never interrupt user interaction if analytics is blocked
  }
}

export const analytics = {
  openLightbox: (workId?: string) =>
    trackGoal('open_lightbox', workId ? { work_id: workId } : undefined),
  bookSimilarFromLightbox: (workId?: string) =>
    trackGoal('book_similar_from_lightbox', workId ? { work_id: workId } : undefined),
  clickTelegram: (source?: string) =>
    trackGoal('click_telegram', source ? { source } : undefined),
  clickInstagram: (source?: string) =>
    trackGoal('click_instagram', source ? { source } : undefined),
  clickTelegramChannel: (source?: string) =>
    trackGoal('click_telegram_channel', source ? { source } : undefined),
  copyBookingMessage: () => trackGoal('copy_booking_message'),
  viewPrices: () => trackGoal('view_prices'),
  clickYandexMaps: (source?: string) =>
    trackGoal('click_yandex_maps', source ? { source } : undefined),
  clickFlashBook: (flashId?: string) =>
    trackGoal('click_flash_book', flashId ? { flash_id: flashId } : undefined),
} as const;

/**
 * Safely sends a virtual pageview hit to Yandex.Metrika for client-side route transitions.
 */
export function trackPageView(url: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.ym?.(YANDEX_METRIKA_ID, 'hit', url);
  } catch {
    // Ignore if blocked by privacy extensions
  }
}

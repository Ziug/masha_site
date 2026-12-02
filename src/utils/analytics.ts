declare global {
  interface Window {
    ym?: (id: number, action: string, ...args: unknown[]) => void;
  }
}

export const YANDEX_METRIKA_ID = 114832302;

export type AnalyticsGoal =
  | 'click_telegram'
  | 'click_instagram'
  | 'copy_booking_message'
  | 'open_lightbox'
  | 'view_prices';

/**
 * Safely triggers a Yandex.Metrika goal in browser environments.
 * No-op during SSR/prerendering or if the counter script is unavailable.
 */
export function trackGoal(goal: AnalyticsGoal | string): void {
  if (typeof window === 'undefined') return;
  try {
    window.ym?.(YANDEX_METRIKA_ID, 'reachGoal', goal);
  } catch {
    // Never interrupt user interaction if analytics is blocked
  }
}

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

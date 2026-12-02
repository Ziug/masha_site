import { SITE_CONFIG } from '../config/siteConfig';
import type { WorkCategory } from './works';

export type FlashStatus = 'available' | 'reserved';

export interface FlashItem {
  id: string;
  title: string;
  /** Импортированное изображение свободного эскиза (JPG или WebP) */
  image?: string;
  alt?: string;
  category: WorkCategory;
  /** Примерный размер, например '8–10 см' */
  approxSize: string;
  /** Фиксированная стоимость флеша, например '7 000 ₽' */
  price: string;
  /** Рекомендуемая зона нанесения */
  placementHint?: string;
  status: FlashStatus;
  note?: string;
}

export interface WarmLeadMeta {
  hasPublishedFlashes: boolean;
  channelActive: boolean;
  channelUrl: string;
  channelHandle: string;
  statusNote: string;
  responseTime: string;
}

/**
 * Свободные авторские флеши (эскизы)
 *
 * Добавить новый флеш за 30 секунд:
 * 1. Положите изображение эскиза в `src/assets/flashes/` и импортируйте сверху.
 * 2. Добавьте объект в массив `FLASH_PREVIEW` ниже:
 *    {
 *      id: 'thorn-iris-flash',
 *      title: 'Шипастый ирис',
 *      image: flash01,
 *      alt: 'Свободный ботанический эскиз шипастого ириса в чёрной графике',
 *      category: 'botanical',
 *      approxSize: '10–12 см',
 *      price: '9 000 ₽',
 *      placementHint: 'Предплечье, плечо, голень',
 *      status: 'available',
 *    }
 *
 * Пока массив пуст, блок «Свободные флеши и окна» спокойно ведёт в Telegram-канал
 * (если задан `SITE_CONFIG.socials.telegramChannelUrl`) или в личные сообщения с готовым текстом.
 */
export const FLASH_PREVIEW: FlashItem[] = [];

export const WARM_LEAD_META: WarmLeadMeta = {
  hasPublishedFlashes: FLASH_PREVIEW.some((item) => item.status === 'available'),
  channelActive: Boolean(SITE_CONFIG.socials.telegramChannelUrl),
  channelUrl: SITE_CONFIG.socials.telegramChannelUrl,
  channelHandle: SITE_CONFIG.socials.telegramChannelHandle,
  statusNote: SITE_CONFIG.bookingWindow.statusLabel,
  responseTime: SITE_CONFIG.bookingWindow.responseTime,
};

import { ArrowUpRight, Clock, ExternalLink, MapPin, Send } from 'lucide-react';
import { GothicCorners, LaceTrim } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { SITE_CONFIG } from '../config/siteConfig';
import { CONTACTS_FAQ } from '../data/faqs';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';

export function ContactsPage() {
  const hasChannel = Boolean(SITE_CONFIG.socials.telegramChannelUrl);

  return (
    <PageShell
      title="Контакты"
      subtitle={`Тату-мастер ${SITE_CONFIG.artistName} в центре Санкт-Петербурга на ${SITE_CONFIG.studio.streetAddress}: в пешей доступности от м. Достоевская, Владимирская и Лиговский проспект. Приём строго по предварительной записи один на один.`}
      breadcrumbs={[{ label: 'Главная', to: '/' }, { label: 'Контакты' }]}
      showBookingCta={false}
    >
      {/* Top 2-Column Regional Details + Direct Contact */}
      <section aria-labelledby="contacts-details-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Structured Regional Address & Studio Info */}
        <div className="lg:col-span-7">
          <h2
            id="contacts-details-heading"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Адрес и расположение в Санкт-Петербурге
          </h2>

          <address className="mt-6 not-italic">
            <dl className="divide-y divide-brass/16 border-t border-b border-brass/16">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-[11px] font-medium tracking-[0.12em] text-sage uppercase sm:col-span-4 sm:pt-0.5">
                  Город и регион
                </dt>
                <dd className="text-sm text-bone sm:col-span-8">
                  Россия, {SITE_CONFIG.city}, {SITE_CONFIG.studio.district}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-[11px] font-medium tracking-[0.12em] text-sage uppercase sm:col-span-4 sm:pt-0.5">
                  Адрес студии
                </dt>
                <dd className="text-sm leading-relaxed text-bone sm:col-span-8">
                  <span className="tabular-nums">{SITE_CONFIG.studio.postalCode}</span>,{' '}
                  {SITE_CONFIG.city}, {SITE_CONFIG.studio.streetAddress}
                  <span className="mt-1 block text-xs text-muted">
                    Тату-коворкинг «{SITE_CONFIG.studio.spaceName}», приватная работа один на один
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-[11px] font-medium tracking-[0.12em] text-sage uppercase sm:col-span-4 sm:pt-0.5">
                  Ближайшее метро
                </dt>
                <dd className="text-sm text-bone sm:col-span-8">
                  <ul className="space-y-1.5">
                    {SITE_CONFIG.studio.metroWalkingTimes.map((item) => (
                      <li key={item.station} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <span className="text-bone">{item.station}</span>
                        <span className="text-xs text-muted tabular-nums">{item.walk}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-2 block text-xs leading-relaxed text-muted">
                    Удобный пешеходный треугольник в центре Санкт-Петербурга вокруг {SITE_CONFIG.studio.streetAddress}
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-[11px] font-medium tracking-[0.12em] text-sage uppercase sm:col-span-4 sm:pt-0.5">
                  Режим приёма
                </dt>
                <dd className="text-sm text-bone sm:col-span-8">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
                    <span>По предварительной записи, {SITE_CONFIG.bookingWindow.ageRequirement.toLowerCase()}</span>
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    {SITE_CONFIG.bookingWindow.statusLabel}, {SITE_CONFIG.bookingWindow.responseTime.toLowerCase()}. Точное время и ориентир входа отправляю после подтверждения записи.
                  </span>
                </dd>
              </div>
            </dl>
          </address>
        </div>

        {/* Right: Direct Messengers & Booking Sanctuary Card */}
        <div className="lg:col-span-5">
          <div className="engraved-frame relative h-full bg-bark-espresso/90 p-6 shadow-[0_20px_48px_rgba(0,0,0,0.42)] sm:p-8">
            <div aria-hidden="true" className="espresso-glow pointer-events-none absolute inset-0" />
            <GothicCorners className="text-brass/75" />

            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl font-normal text-bone sm:text-3xl">
                  Связаться и записаться
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Основной способ связи для обсуждения эскиза, расчёта стоимости и выбора даты в Санкт-Петербурге — сообщения в Telegram или Instagram Direct.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={SITE_CONFIG.socials.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_telegram', { source: 'contacts_page' })}
                    className="inline-flex min-h-[52px] items-center justify-between gap-3 border border-bone/35 bg-bone px-5 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                      <span>Написать в Telegram</span>
                    </span>
                    <span className="text-[11px] font-normal tracking-normal text-forest-deep/75 normal-case">
                      {SITE_CONFIG.socials.telegramHandle}
                    </span>
                  </a>

                  <a
                    href={SITE_CONFIG.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGoal('click_instagram', { source: 'contacts_page' })}
                    className="inline-flex min-h-[52px] items-center justify-between gap-3 border border-brass/45 bg-forest-deep/80 px-5 text-xs font-medium tracking-[0.12em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-card active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
                      <span>Instagram Direct</span>
                    </span>
                    <span className="text-[11px] font-normal tracking-normal text-muted normal-case">
                      {SITE_CONFIG.socials.instagramHandle}
                    </span>
                  </a>

                  {hasChannel && (
                    <a
                      href={SITE_CONFIG.socials.telegramChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackGoal('click_telegram_channel', { source: 'contacts_page' })}
                      className="inline-flex min-h-[48px] items-center justify-between gap-3 border border-brass/28 bg-forest-card/55 px-5 text-xs font-medium tracking-[0.1em] text-bone/90 uppercase transition-[border-color,color,transform] duration-150 hover:border-brass/65 hover:text-bone active:scale-[0.98]"
                    >
                      <span>Telegram-канал с флешами</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
                    </a>
                  )}
                </div>
              </div>

              <div className="border-t border-brass/18 pt-4">
                <Link
                  to="/#booking"
                  className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm text-brass transition-colors duration-150 hover:text-bone"
                >
                  <span>Собрать сообщение с размером и идеей</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Yandex Map */}
      <section aria-labelledby="contacts-map-heading" className="mt-14 sm:mt-20">
        <LaceTrim className="mb-10 opacity-75 sm:mb-12" />

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="contacts-map-heading"
              className="font-display text-2xl font-normal text-bone sm:text-3xl"
            >
              Студия на Яндекс Картах
            </h2>
            <p className="mt-2 text-sm text-muted">
              {SITE_CONFIG.city}, {SITE_CONFIG.studio.streetAddress} ({SITE_CONFIG.studio.spaceName})
            </p>
          </div>

          <a
            href={SITE_CONFIG.studio.yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGoal('click_yandex_maps', { source: 'contacts_map_link' })}
            className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
            <span>Открыть маршрут и отзывы</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
          </a>
        </div>

        <div className="engraved-frame relative overflow-hidden bg-bark-espresso/85 p-2 shadow-[0_24px_56px_rgba(0,0,0,0.45)] sm:p-3">
          <GothicCorners className="text-brass/70" />
          <div className="relative overflow-hidden border border-brass/22 bg-forest-card">
            <iframe
              src={SITE_CONFIG.studio.yandexMapsWidgetUrl}
              title={`Карта проезда: ${SITE_CONFIG.city}, ${SITE_CONFIG.studio.streetAddress}, ${SITE_CONFIG.studio.spaceName}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full border-0 sm:h-[440px]"
            />
          </div>
        </div>
      </section>

      {/* Adjacent Metro Walking Routes (Владимирская & Лиговский проспект) */}
      <section aria-label="Пешие маршруты от соседних станций метро" className="mt-14 sm:mt-18">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="relative border border-brass/25 bg-forest-card/75 p-6 sm:p-7">
            <GothicCorners className="text-brass/50" />
            <h2 className="font-display text-2xl font-normal text-bone sm:text-[1.75rem]">
              Тату у м. Владимирская (5 минут пешком)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Станции «Владимирская» и «Достоевская» образуют единый пересадочный узел, поэтому
              дорога от выхода с красной ветки занимает около пяти минут спокойным шагом. Выйдите на
              Владимирскую площадь, перейдите дорогу к началу улицы Достоевского и двигайтесь прямо
              вдоль исторической застройки до дома 40-44Б.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Тату-коворкинг «{SITE_CONFIG.studio.spaceName}» расположен на тихой стороне улицы:
              после подтверждения записи я высылаю точный ориентир входа и номер домофона, чтобы вы
              нашли дверь без лишних поисков.
            </p>
          </article>

          <article className="relative border border-brass/25 bg-forest-card/75 p-6 sm:p-7">
            <GothicCorners className="text-brass/50" />
            <h2 className="font-display text-2xl font-normal text-bone sm:text-[1.75rem]">
              Тату рядом с м. Лиговский проспект (7–8 минут пешком)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              От станции метро «Лиговский проспект» удобно дойти пешком за 7–8 минут. После выхода
              из вестибюля направляйтесь по улице Разъезжей в сторону центра (мимо уютных кофеен и
              кварталов старого фонда), затем сверните направо на улицу Достоевского и пройдите
              буквально один квартал до дома 40-44Б.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Если вы едете на автомобиле, по улице Достоевского и соседней Разъезжей действует
              зона городской платной парковки Центрального района — место обычно находится в паре
              минут ходьбы от входа.
            </p>
          </article>
        </div>
      </section>

      {/* Local Route FAQs (synced 1:1 with FAQPage JSON-LD) */}
      <section aria-labelledby="contacts-faq-heading" className="mt-14 sm:mt-18">
        <h2
          id="contacts-faq-heading"
          className="font-display text-2xl font-normal text-bone sm:text-3xl"
        >
          Частые вопросы о дороге
        </h2>
        <dl className="mt-5 divide-y divide-brass/20 border-t border-b border-brass/20">
          {CONTACTS_FAQ.map((item) => (
            <div key={item.question} className="py-5">
              <dt className="font-display text-xl font-normal text-bone sm:text-2xl">
                {item.question}
              </dt>
              <dd className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Quiet Related Links */}
      <section
        aria-label="Полезные разделы"
        className="mt-12 border-t border-brass/18 pt-6"
      >
        <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm text-muted">
          <Link to="/prices/" className="editorial-link min-h-[44px] hover:text-bone">
            Цены на тату в СПб
          </Link>
          <Link to="/care/" className="editorial-link min-h-[44px] hover:text-bone">
            Подготовка и уход
          </Link>
          <Link to="/guides/" className="editorial-link min-h-[44px] hover:text-bone">
            Гид по татуировкам
          </Link>
          <Link to="/terms/" className="editorial-link min-h-[44px] hover:text-bone">
            Правила записи
          </Link>
          <Link to="/about/" className="editorial-link min-h-[44px] hover:text-bone">
            О мастере
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

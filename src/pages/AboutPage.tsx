import { ExternalLink, MapPin, Send } from 'lucide-react';
import { REDESIGN_ASSETS } from '../assets/redesign/manifest';
import { GothicCorners, LaceDivider, PointedArchOverlay } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { STYLE_LINKS } from '../routes';
import { trackGoal } from '../utils/analytics';

const FIRST_VISIT_LEDGER = [
  {
    label: 'Возраст',
    text: `${SITE_CONFIG.bookingWindow.ageRequirement}, на сеанс нужен оригинал паспорта.`,
  },
  {
    label: 'Предоплата',
    text: 'Запись подтверждается предоплатой, она полностью входит в итоговую стоимость.',
  },
  {
    label: 'Ритм сеанса',
    text: 'Спокойная работа один на один без сопровождающих, с перерывами, когда нужно.',
  },
] as const;

const SESSION_STEPS = [
  {
    step: 'Этап 1',
    title: 'Идея и обсуждение',
    text: 'В переписке уточняем настроение, размер, расположение и референсы. Если нужна помощь с выбором зоны или стиля, спокойно подбираем вариант вместе.',
  },
  {
    step: 'Этап 2',
    title: 'Эскиз и примерка по анатомии',
    text: 'Готовлю рисунок под линии вашего тела. Перед началом сеанса прикладываем трансфер, оцениваем пропорции в движении и при необходимости корректируем масштаб.',
  },
  {
    step: 'Этап 3',
    title: 'Сеанс в спокойном ритме',
    text: `Работаем один на один в тату-коворкинге «${SITE_CONFIG.studio.spaceName}» у ${SITE_CONFIG.studio.metro}. Можно делать перерывы, пить чай и не торопиться, чтобы процесс оставался комфортным.`,
  },
  {
    step: 'Этап 4',
    title: 'Заживление и обратная связь',
    text: 'После завершения закрываю работу плёнкой или повязкой, рассказываю обо всех нюансах ухода и остаюсь на связи, пока татуировка полностью не заживёт.',
  },
] as const;

export function AboutPage() {
  return (
    <PageShell
      title="О мастере"
      subtitle={`Маша, тату-мастер в Санкт-Петербурге (${SITE_CONFIG.studio.metro}). Ботанический блэкворк, органичный шипастый орнамент, тонкая графика и гравюрная штриховка.`}
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'О мастере' },
      ]}
      bookingCtaHeading="Обсудить эскиз в Telegram"
      bookingCtaText="Расскажите о вашей идее или выберите готовый флеш. Подберём композицию под анатомию и удобное время для сеанса."
    >
      {/* Approach + Nocturnal Herbarium Editorial Spread */}
      <section aria-labelledby="approach-heading" className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2
            id="approach-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            Внимание к анатомии и тихим деталям
          </h2>
          <p className="text-sm leading-relaxed text-bone/90 sm:text-base">
            В работе мне близка сдержанная, живая эстетика, в которой рисунок не спорит с телом, а
            продолжает его естественные линии. Основные направления в портфолио включают тёмную
            ботанику, органичный шипастый орнамент, тонкую графику и гравюрную иллюстрацию.
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Каждый эскиз строится вокруг конкретной зоны: изгиб плеча, ключицы, предплечья или бедра
            подсказывает движение ветвей, ритм штрихов и баланс контраста. Я уделяю много внимания
            тому, как татуировка будет выглядеть не только в день сеанса, но и после полного
            заживления спустя годы.
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Вы можете прийти со своей идеей для индивидуального проекта или выбрать свободный авторский
            флеш. Все направления можно посмотреть отдельно в архиве работ.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {STYLE_LINKS.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="inline-flex min-h-[44px] items-center border border-brass/38 bg-bark-espresso/85 px-4 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-bark-elevated active:scale-[0.97]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Pointed-Arch Relic & Curated Herbarium Moodboard Diptych */}
        <div className="flex flex-col items-center gap-5 lg:col-span-5 lg:items-end">
          {/* SVG clipPath matching gothic-arch-filigree.svg inner lancet ogive (420x560, 3:4) */}
          <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0" focusable="false">
            <defs>
              <clipPath id="about-lancet-arch-clip" clipPathUnits="objectBoundingBox">
                <path d="M0.0952 0.9286 L0.0952 0.4036 C0.0952 0.25 0.2333 0.1357 0.5 0.0679 C0.7667 0.1357 0.9048 0.25 0.9048 0.4036 L0.9048 0.9286 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* PORTRAIT / WORKSPACE SWAP SLOT:
              Замените REDESIGN_ASSETS.moodLaceChrysanthemums ниже на портрет Маши или фото рабочего места
              в коворкинге (рекомендуется портрет 3:4 в WebP, без затемняющих фильтров). */}
          <div className="relative aspect-[3/4] w-full max-w-[290px] bg-bark-espresso/92 shadow-[0_24px_56px_rgba(0,0,0,0.52)]">
            <div
              className="absolute inset-0 overflow-hidden bg-forest-deep"
              style={{ clipPath: 'url(#about-lancet-arch-clip)' }}
            >
              <img
                src={REDESIGN_ASSETS.moodLaceChrysanthemums.src}
                alt={REDESIGN_ASSETS.moodLaceChrysanthemums.alt}
                width={REDESIGN_ASSETS.moodLaceChrysanthemums.width}
                height={REDESIGN_ASSETS.moodLaceChrysanthemums.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <PointedArchOverlay className="pointer-events-none absolute inset-0 z-10 h-full w-full" />
          </div>

          <div className="flex w-full max-w-[330px] items-end justify-center gap-4 lg:justify-end">
            <div className="engraved-frame relative w-28 shrink-0 bg-bark-espresso/90 p-1.5 shadow-[0_16px_36px_rgba(0,0,0,0.42)]">
              <GothicCorners className="text-brass/50" />
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={REDESIGN_ASSETS.moodLinocutLace.src}
                  alt={REDESIGN_ASSETS.moodLinocutLace.alt}
                  width={REDESIGN_ASSETS.moodLinocutLace.width}
                  height={REDESIGN_ASSETS.moodLinocutLace.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="engraved-frame relative flex-1 bg-bark-espresso/90 p-1.5 shadow-[0_16px_36px_rgba(0,0,0,0.42)]">
              <GothicCorners className="text-brass/55" />
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={REDESIGN_ASSETS.moodPetersburgBirches.src}
                  alt={REDESIGN_ASSETS.moodPetersburgBirches.alt}
                  width={REDESIGN_ASSETS.moodPetersburgBirches.width}
                  height={REDESIGN_ASSETS.moodPetersburgBirches.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Studio & Sterility */}
      <section aria-labelledby="studio-heading" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="engraved-frame relative bg-bark-espresso/90 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.38)]">
          <GothicCorners className="text-brass/65" />
          <div className="relative z-10">
            <h2
              id="studio-heading"
              className="font-display text-2xl font-normal text-bone sm:text-3xl"
            >
              Пространство у {SITE_CONFIG.studio.metro}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Приём ведётся по предварительной записи в формате приватной работы один на один в
              тату-коворкинге <span className="text-bone">{SITE_CONFIG.studio.spaceName}</span> по
              адресу <span className="text-bone">{SITE_CONFIG.studio.streetAddress}</span>. Спокойное,
              аккуратное пространство без суеты, где легко расслабиться во время сеанса.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              До студии удобно дойти пешком от трёх станций метро в центре Санкт-Петербурга:{' '}
              <span className="text-bone">м. Достоевская</span> (3–4 мин пешком),{' '}
              <span className="text-bone">м. Владимирская</span> (5 мин пешком) и{' '}
              <span className="text-bone">м. Лиговский проспект</span> (7–8 мин пешком). Подробные
              ориентиры входа я дополнительно отправляю после подтверждения записи.
            </p>
            <div className="mt-5">
              <a
                href={SITE_CONFIG.studio.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGoal('click_yandex_maps', { source: 'about' })}
                className="inline-flex min-h-[44px] items-center gap-2 border border-brass/45 bg-forest-deep/80 px-4 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-forest-deep active:scale-[0.97]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.6} />
                <span>Отзывы и маршрут на Яндекс Картах</span>
              </a>
            </div>
          </div>
        </article>

        <article className="engraved-frame relative bg-bark-espresso/90 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.38)]">
          <GothicCorners className="text-brass/65" />
          <div className="relative z-10">
            <h2 className="font-display text-2xl font-normal text-bone sm:text-3xl">
              Стерильность и безопасность
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Все иглы и картриджи одноразовые и вскрываются из заводской стерильной упаковки строго при
              вас перед началом работы. Рабочее пространство и оборудование полностью закрываются
              одноразовой барьерной защитой.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Поверхности проходят дезинфекцию профессиональными средствами до и после каждого клиента, а
              в работе используются проверенные чёрные пигменты и гипоаллергенные материалы для ухода.
            </p>
          </div>
        </article>
      </section>

      {/* Compact 3-Item Hairline Ledger: Before First Booking */}
      <section aria-labelledby="first-visit-heading" className="mt-10 sm:mt-12">
        <h2
          id="first-visit-heading"
          className="font-display text-2xl font-normal text-bone sm:text-3xl"
        >
          Перед первой записью
        </h2>
        <dl className="mt-5 grid grid-cols-1 divide-y divide-brass/16 border-t border-b border-brass/24 md:grid-cols-3 md:divide-x md:divide-y-0">
          {FIRST_VISIT_LEDGER.map((item) => (
            <div
              key={item.label}
              className="py-4 first:pt-4 last:pb-4 md:px-6 md:py-5 md:first:pl-0 md:last:pr-0"
            >
              <dt className="text-[11px] font-medium tracking-[0.1em] text-brass uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* How a Session Flows */}
      <section aria-labelledby="process-heading">
        <h2
          id="process-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Как проходит работа
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SESSION_STEPS.map((item) => (
            <article
              key={item.step}
              className="border border-border-moss bg-forest-card/90 p-5"
            >
              <p className="text-xs font-medium tracking-[0.1em] text-brass uppercase">
                {item.step}
              </p>
              <h3 className="font-display mt-2 text-2xl font-normal text-bone">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>

        {/* Direct Socials & Internal Links */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={SITE_CONFIG.socials.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGoal('click_telegram', { source: 'about' })}
            className="inline-flex min-h-[46px] items-center gap-2 border border-brass/55 bg-bark-espresso/90 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-bark-elevated active:scale-[0.97]"
          >
            <Send className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
            <span>Telegram {SITE_CONFIG.socials.telegramHandle}</span>
          </a>
          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackGoal('click_instagram', { source: 'about' })}
            className="inline-flex min-h-[46px] items-center gap-2 border border-border-bark bg-forest-card/90 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass/75 hover:bg-bark-espresso active:scale-[0.97]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
            <span>Instagram {SITE_CONFIG.socials.instagramHandle}</span>
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
          <Link to="/works/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Все работы
          </Link>
          <Link to="/prices/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Цены на тату
          </Link>
          <Link to="/care/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Подготовка и уход
          </Link>
          <Link to="/contacts/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Контакты и карта
          </Link>
          <Link to="/terms/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Правила записи
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

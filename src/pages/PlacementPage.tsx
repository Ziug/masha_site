import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { GothicCorners, LaceTrim } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { COPY } from '../config/siteConfig';
import {
  getOtherPlacements,
  PLACEMENTS_DATA,
  type PlacementSlug,
} from '../data/placements';
import { STYLES_DATA } from '../data/styles';
import { WORKS, type TattooWork } from '../data/works';
import { Link, useNavigate } from '../router';
import { trackGoal } from '../utils/analytics';

const SpecimenLightbox = lazy(() =>
  import('../components/SpecimenLightbox').then((mod) => ({ default: mod.SpecimenLightbox }))
);

const CARD_SIZES = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px';
const FEATURED_SIZES = '(max-width: 768px) 92vw, 440px';

export interface PlacementPageProps {
  slug: PlacementSlug;
  onBookSimilar?: (work: TattooWork) => void;
}

function getWorkSrcSet(work: TattooWork): string | undefined {
  if (work.thumb && work.card) {
    return `${work.thumb} 180w, ${work.card} ${work.width ?? 760}w`;
  }
  return undefined;
}

export function PlacementPage({ slug, onBookSimilar }: PlacementPageProps) {
  const placement = PLACEMENTS_DATA[slug];
  const navigate = useNavigate();
  const otherPlacements = useMemo(() => getOtherPlacements(slug), [slug]);

  const matchedWorks = useMemo(() => {
    return placement.workIds
      .map((id) => WORKS.find((work) => work.id === id))
      .filter((work): work is TattooWork => Boolean(work));
  }, [placement.workIds]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const openLightbox = useCallback(
    (index: number, trigger?: HTMLElement | null) => {
      if (trigger) lastTriggerRef.current = trigger;
      const targetWork = matchedWorks[index];
      if (targetWork) {
        trackGoal('open_lightbox', { work: targetWork.id });
      }
      setLightboxIndex(index);
    },
    [matchedWorks]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      if (skipFocusRestoreRef.current) {
        skipFocusRestoreRef.current = false;
        return;
      }
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleBookSimilar = useCallback(
    (work: TattooWork) => {
      if (onBookSimilar) {
        onBookSimilar(work);
      } else {
        trackGoal('book_similar_from_lightbox', { work: work.id });
        navigate('/#booking');
      }
    },
    [onBookSimilar, navigate]
  );

  const handleBookSimilarFromLightbox = useCallback(
    (work: TattooWork) => {
      skipFocusRestoreRef.current = true;
      handleBookSimilar(work);
    },
    [handleBookSimilar]
  );

  return (
    <PageShell
      title={placement.h1}
      subtitle={placement.subtitle}
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Работы', to: '/works/' },
        { label: placement.navLabel },
      ]}
      maxWidthClass="max-w-5xl"
      bookingCtaHeading={placement.bookingCtaHeading}
      bookingCtaText={placement.bookingCtaText}
    >
      {/* Compact Practical Ledger (Pain / Session / Healing) */}
      <section aria-label="Ключевые ориентиры зоны" className="mb-10 sm:mb-12">
        <dl className="grid grid-cols-1 divide-y divide-brass/20 border-t border-b border-brass/20 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-4 md:px-6 md:py-5 md:first:pl-0">
            <dt className="text-[11px] font-medium tracking-[0.12em] text-brass uppercase">
              Ощущения
            </dt>
            <dd className="mt-1.5 text-sm text-bone/90 tabular-nums">{placement.painLevel}</dd>
          </div>
          <div className="py-4 md:px-6 md:py-5">
            <dt className="text-[11px] font-medium tracking-[0.12em] text-brass uppercase">
              Время сеанса
            </dt>
            <dd className="mt-1.5 text-sm text-bone/90 tabular-nums">
              {placement.sessionDuration}
            </dd>
          </div>
          <div className="py-4 md:px-6 md:py-5 md:last:pr-0">
            <dt className="text-[11px] font-medium tracking-[0.12em] text-brass uppercase">
              Заживление
            </dt>
            <dd className="mt-1.5 text-sm text-bone/90">{placement.healingWindow}</dd>
          </div>
        </dl>
      </section>

      {/* Lead Editorial Intro */}
      <section aria-label="Вступление" className="mb-10 max-w-3xl space-y-4 sm:mb-14">
        {placement.leadParagraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className={
              idx === 0
                ? 'text-sm leading-relaxed text-bone/90 sm:text-base'
                : 'text-sm leading-relaxed text-muted sm:text-base'
            }
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Real Works on This Placement */}
      <section aria-labelledby="placement-works-heading">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
          <h2
            id="placement-works-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            Примеры работ
          </h2>
          <Link
            to="/works/"
            className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
          >
            <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
              Весь архив работ
            </span>
          </Link>
        </div>

        {matchedWorks.length === 1 && matchedWorks[0] ? (
          (() => {
            const featuredWork = matchedWorks[0];
            return (
              <article className="relative border border-brass/30 bg-bark-espresso/88 p-4 shadow-[0_22px_54px_rgba(0,0,0,0.48)] sm:p-6">
                <GothicCorners className="text-brass/65" />
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-6 lg:col-span-5">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(0, e.currentTarget)}
                      className="group relative block w-full overflow-hidden border border-brass/28 bg-forest-deep text-left active:scale-[0.992]"
                    >
                      <span className="sr-only">
                        {COPY.works.lightbox.zoomIn}: {featuredWork.title}, {featuredWork.placement}
                      </span>
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={featuredWork.card ?? featuredWork.image}
                          srcSet={getWorkSrcSet(featuredWork)}
                          sizes={FEATURED_SIZES}
                          width={featuredWork.width ?? 760}
                          height={featuredWork.height ?? 1013}
                          alt={featuredWork.alt}
                          loading="lazy"
                          decoding="async"
                          style={{
                            objectPosition: featuredWork.objectPosition ?? '50% 50%',
                            transform: featuredWork.cropScale
                              ? `scale(${featuredWork.cropScale})`
                              : undefined,
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center border border-brass/45 bg-forest-deep/85 text-bone/90 backdrop-blur-xs transition-[border-color,background-color] duration-150 group-hover:border-brass group-hover:bg-forest-deep"
                        >
                          <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                      </div>
                    </button>
                  </div>

                  <div className="space-y-4 md:col-span-6 lg:col-span-7">
                    <span className="font-display text-4xl leading-none text-brass/45 tabular-nums select-none">
                      01
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-3xl font-normal text-bone sm:text-4xl">
                        {featuredWork.title}
                      </h3>
                      {featuredWork.healed === true && (
                        <span className="inline-flex shrink-0 items-center border border-brass/40 bg-forest-card/80 px-2 py-0.5 text-[11px] tracking-[0.06em] text-brass uppercase">
                          {COPY.works.lightbox.healedBadge}
                        </span>
                      )}
                    </div>
                    {featuredWork.note && (
                      <p className="text-sm leading-relaxed text-bone/85 sm:text-base">
                        {featuredWork.note}
                      </p>
                    )}

                    <dl className="space-y-2.5 border-t border-border-bark pt-4 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-sage">{COPY.works.lightbox.placementLabel}</dt>
                        <dd className="text-right text-bone/90">{featuredWork.placement}</dd>
                      </div>
                      {featuredWork.technique && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-sage">{COPY.works.lightbox.techniqueLabel}</dt>
                          <dd className="text-right text-bone/90">{featuredWork.technique}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handleBookSimilar(featuredWork)}
                        className="inline-flex min-h-[46px] items-center justify-center border border-brass/80 bg-brass/15 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color,transform] duration-150 hover:border-brass hover:bg-brass/25 active:scale-[0.97]"
                      >
                        {COPY.works.lightbox.bookSimilar}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => openLightbox(0, e.currentTarget)}
                        className="inline-flex min-h-[46px] items-center justify-center border border-brass/35 bg-forest-card/70 px-4 text-xs font-medium tracking-[0.08em] text-bone/90 uppercase transition-[border-color,color,transform] duration-150 hover:border-brass hover:text-bone active:scale-[0.97]"
                      >
                        Открыть крупно
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })()
        ) : (
          <div
            className={
              matchedWorks.length === 2
                ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7'
                : 'grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3'
            }
          >
            {matchedWorks.map((work, idx) => (
              <article
                key={work.id}
                className="group relative flex flex-col border border-brass/28 bg-bark-espresso/92 p-2.5 shadow-[0_18px_46px_rgba(0,0,0,0.44)] transition-[border-color] duration-200 hover:border-brass/65 sm:p-3"
              >
                <GothicCorners className="text-brass/55 transition-colors duration-200 group-hover:text-brass" />
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4 active:scale-[0.992]"
                >
                  <span className="sr-only">{COPY.works.lightbox.zoomIn}: </span>
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-forest-deep">
                    <img
                      src={work.card ?? work.image}
                      srcSet={getWorkSrcSet(work)}
                      sizes={CARD_SIZES}
                      width={work.width ?? 760}
                      height={work.height ?? 1013}
                      alt={work.alt}
                      loading="lazy"
                      decoding="async"
                      style={{
                        objectPosition: work.objectPosition ?? '50% 50%',
                        transform: work.cropScale ? `scale(${work.cropScale})` : undefined,
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-brass/45 bg-forest-deep/85 text-bone/90 backdrop-blur-xs transition-[border-color,background-color] duration-150 group-hover:border-brass group-hover:bg-forest-deep"
                    >
                      <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-display text-lg leading-none text-brass/80 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-2xl leading-snug font-normal text-bone">
                          {work.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs tracking-[0.04em] text-muted">{work.placement}</p>
                    </div>
                    {work.technique && (
                      <p className="mt-2.5 border-t border-border-bark/80 pt-2.5 text-xs leading-relaxed text-sage">
                        {work.technique}
                      </p>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <LaceTrim className="my-14 sm:my-20" />

      {/* Editorial Body Sections */}
      <div className="space-y-12 sm:space-y-14">
        <section aria-labelledby="placement-anatomy-heading" className="max-w-3xl space-y-4">
          <h2
            id="placement-anatomy-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            {placement.anatomySection.heading}
          </h2>
          {placement.anatomySection.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </section>

        <section
          aria-labelledby="placement-pain-heading"
          className="grid grid-cols-1 gap-8 border-t border-brass/20 pt-10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="space-y-4 lg:col-span-7">
            <h2
              id="placement-pain-heading"
              className="font-display text-3xl font-normal text-bone sm:text-4xl"
            >
              {placement.painAndSessionSection.heading}
            </h2>
            {placement.painAndSessionSection.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-muted sm:text-base">
                {paragraph}
              </p>
            ))}
            <div className="pt-1">
              <Link
                to="/guides/bolno-li-delat-tatu/"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
              >
                <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                  Смотреть полную карту боли по частям тела
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          <div className="relative border border-brass/28 bg-forest-card/70 p-6 lg:col-span-5">
            <GothicCorners className="text-brass/45" />
            <h3 className="font-display text-2xl font-normal text-bone">Подходящие стили</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Направления, которые особенно естественно раскрываются на этой зоне тела:
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-bone/90">
              {placement.recommendedStyles.map((styleSlug) => {
                const styleItem = STYLES_DATA[styleSlug];
                return (
                  <li key={styleSlug}>
                    <Link
                      to={styleItem.path}
                      className="flex min-h-[44px] items-center justify-center border border-border-moss bg-forest-deep/65 px-3 py-2 text-center transition-[border-color,color] duration-150 hover:border-brass/65 hover:text-brass"
                    >
                      {styleItem.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="placement-healing-heading"
          className="max-w-3xl space-y-4 border-t border-brass/20 pt-10"
        >
          <h2
            id="placement-healing-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            {placement.prepAndHealingSection.heading}
          </h2>
          {placement.prepAndHealingSection.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </section>
      </div>

      {/* Price & Aftercare Bridge */}
      <section aria-label="Стоимость и уход" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="relative flex flex-col justify-between border border-brass/28 bg-bark-espresso/75 p-6">
          <GothicCorners className="text-brass/50" />
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-bone sm:text-3xl">
              Ориентир по стоимости
            </h2>
            <p className="text-sm leading-relaxed text-muted">{placement.priceHint}</p>
          </div>
          <div className="mt-4 pt-1">
            <Link
              to="/prices/"
              onClick={() => trackGoal('view_prices')}
              className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
            >
              <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                Прайс по размерам
              </span>
            </Link>
          </div>
        </div>

        <div className="relative flex flex-col justify-between border border-brass/28 bg-forest-card/75 p-6">
          <GothicCorners className="text-brass/50" />
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-bone sm:text-3xl">
              Подготовка и уход
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Подробная схема заживления по дням, сравнение заживляющей плёнки с классическим уходом
              и список ограничений в первые две недели.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 pt-1">
            <Link
              to="/care/"
              className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
            >
              <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                Памятка по уходу
              </span>
            </Link>
            <Link
              to="/guides/zazhivlenie-tatu-po-dnyam/"
              className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-bone/85 uppercase transition-colors duration-150 hover:text-bone"
            >
              <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                Заживление по дням
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Placement FAQ */}
      <section aria-labelledby="placement-faq-heading" className="mt-14 sm:mt-20">
        <h2
          id="placement-faq-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Частые вопросы
        </h2>
        <dl className="mt-6 divide-y divide-brass/20 border-t border-b border-brass/20">
          {placement.faq.map((item) => (
            <div key={item.question} className="py-5 sm:py-6">
              <dt className="font-display text-xl font-normal text-bone sm:text-2xl">
                {item.question}
              </dt>
              <dd className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Sibling Placements (3 cards -> clean 3-col grid, zero orphans) */}
      <section aria-labelledby="other-placements-heading" className="mt-14 sm:mt-20">
        <h2
          id="other-placements-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Другие зоны тела
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {otherPlacements.map((other) => (
            <Link
              key={other.slug}
              to={other.path}
              className="group relative flex flex-col justify-between border border-brass/25 bg-forest-card/70 p-5 transition-[border-color,background-color,transform] duration-200 hover:border-brass/65 hover:bg-forest-card active:scale-[0.99]"
            >
              <GothicCorners className="text-brass/45 transition-colors duration-200 group-hover:text-brass/85" />
              <div>
                <h3 className="font-display text-2xl font-normal text-bone">{other.navLabel}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{other.shortDescription}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors group-hover:text-bone">
                <span>Открыть зону</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <SpecimenLightbox
            works={matchedWorks}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onNavigate={setLightboxIndex}
            onBookSimilar={handleBookSimilarFromLightbox}
          />
        </Suspense>
      )}
    </PageShell>
  );
}

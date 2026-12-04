import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { GothicCorners, LaceTrim } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { COPY, SITE_CONFIG } from '../config/siteConfig';
import { PLACEMENT_LIST } from '../data/placements';
import { STYLE_LIST } from '../data/styles';
import { WORKS, type TattooWork, type WorkCategory } from '../data/works';
import { Link, useNavigate } from '../router';
import { getRouteByPath } from '../routes';
import { trackGoal } from '../utils/analytics';

const SpecimenLightbox = lazy(() =>
  import('../components/SpecimenLightbox').then((mod) => ({ default: mod.SpecimenLightbox }))
);

const GALLERY_CARD_SIZES = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px';

type FilterValue = 'all' | WorkCategory;

export interface WorksPageProps {
  onBookSimilar?: (work: TattooWork) => void;
}

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: COPY.works.allFilter },
  { value: 'botanical', label: COPY.works.categories.botanical },
  { value: 'ornamental', label: COPY.works.categories.ornamental },
  { value: 'graphic', label: COPY.works.categories.graphic },
  { value: 'illustrative', label: COPY.works.categories.illustrative },
];

function getWorkSrcSet(work: TattooWork): string | undefined {
  if (work.thumb && work.card) {
    return `${work.thumb} 180w, ${work.card} ${work.width ?? 760}w`;
  }
  return undefined;
}

function formatFolioNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function WorksPage({ onBookSimilar }: WorksPageProps = {}) {
  const route = getRouteByPath('/works/');
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const visibleWorks = useMemo(() => {
    if (activeCategory === 'all') return WORKS;
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = useCallback(
    (index: number, trigger?: HTMLElement | null) => {
      if (trigger) lastTriggerRef.current = trigger;
      const targetWork = visibleWorks[index];
      if (targetWork) {
        trackGoal('open_lightbox', { work: targetWork.id });
      }
      setLightboxIndex(index);
    },
    [visibleWorks]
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

  const gridColumnsClass =
    visibleWorks.length === 1
      ? 'grid-cols-1 max-w-md'
      : visibleWorks.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <PageShell
      title={route?.h1 ?? 'Работы'}
      subtitle="Архив татуировок в Санкт-Петербурге: ботанический блэкворк, органичный шипастый орнамент, тонкая графика и винтажная гравюра."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Работы' },
      ]}
      maxWidthClass="max-w-6xl"
      bookingCtaHeading="Понравилось направление?"
      bookingCtaText="Пришлите в Telegram примерный размер, зону и пару слов о настроении будущей татуировки. Обсудим индивидуальный эскиз или свободные флеши в СПб."
    >
      {/* Editorial Intro */}
      <section aria-label="О портфолио" className="mb-10 max-w-3xl space-y-4 sm:mb-12">
        <p className="text-sm leading-relaxed text-bone/90 sm:text-base">
          В этом архиве собраны выполненные татуировки в шести основных направлениях: тёмная
          ботаника, цветочные композиции, шипастый органичный орнамент, тонкая чёрная графика,
          гравюрная иллюстрация и готика. Каждая работа строится с вниманием к естественным линиям
          тела, чистому негативному пространству и спокойному контрасту, который сохраняет
          читаемость после заживления.
        </p>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Все фотографии показаны без искажающих фильтров, чтобы можно было честно оценить
          толщину контура, плотность чёрного пигмента и мягкость теней. Нажмите на любую
          карточку, чтобы рассмотреть детали в полном размере и перейти между работами.
        </p>
      </section>

      {/* Apothecary Index Filter Tabs */}
      <section aria-label="Галерея работ">
        <div
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-brass/20 pb-3 sm:mb-10 sm:gap-x-7"
          role="tablist"
          aria-label="Фильтр по стилю татуировки"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeCategory === option.value;
            return (
              <button
                key={option.value}
                id={`works-tab-${option.value}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="works-gallery-panel"
                onClick={() => {
                  setActiveCategory(option.value);
                  setLightboxIndex(null);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 text-xs tracking-[0.09em] uppercase transition-[border-color,color,transform] duration-150 active:scale-[0.97] ${
                  isSelected
                    ? 'border-brass font-medium text-bone'
                    : 'border-transparent text-muted hover:border-brass/40 hover:text-bone'
                }`}
              >
                {isSelected && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 8 8"
                    className="h-2 w-2 shrink-0 text-brass"
                    fill="currentColor"
                  >
                    <path d="M4 0L8 4L4 8L0 4Z" />
                  </svg>
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Engraved Herbarium Folio Grid */}
        <div
          id="works-gallery-panel"
          role="tabpanel"
          aria-labelledby={`works-tab-${activeCategory}`}
          className={`grid gap-6 sm:gap-7 ${gridColumnsClass}`}
        >
          {visibleWorks.map((work, idx) => (
            <article
              key={work.id}
              className="group relative flex flex-col border border-brass/28 bg-bark-espresso/92 p-2.5 shadow-[0_18px_46px_rgba(0,0,0,0.44)] transition-[border-color] duration-200 hover:border-brass/65 sm:p-3"
            >
              <GothicCorners className="text-brass/55 transition-colors duration-200 group-hover:text-brass" />

              <button
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`${COPY.works.lightbox.zoomIn}: ${work.title}, ${work.placement}`}
                className="flex flex-1 flex-col text-left focus-visible:outline-offset-4 active:scale-[0.992]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-forest-deep">
                  <img
                    src={work.card ?? work.image}
                    srcSet={getWorkSrcSet(work)}
                    sizes={GALLERY_CARD_SIZES}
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
                        {formatFolioNumber(idx)}
                      </span>
                      <h2 className="font-display text-2xl leading-snug font-normal text-bone">
                        {work.title}
                      </h2>
                      {work.healed === true && (
                        <span className="inline-flex shrink-0 items-center border border-brass/38 bg-forest-card/80 px-2 py-0.5 text-[11px] tracking-[0.06em] text-brass uppercase">
                          {COPY.works.lightbox.healedBadge}
                        </span>
                      )}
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
      </section>

      <LaceTrim className="my-14 sm:my-20" />

      {/* Style Pages Directory */}
      <section aria-labelledby="styles-directory-heading">
        <div className="mb-8 max-w-2xl">
          <h2
            id="styles-directory-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            Направления и стили
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            На отдельных страницах стилей собраны особенности техники, рекомендации по выбору зоны
            на теле, ответы на частые вопросы и ориентиры по масштабу работы.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STYLE_LIST.map((style) => (
            <Link
              key={style.slug}
              to={style.path}
              className="group relative flex flex-col justify-between border border-brass/25 bg-forest-card/75 p-5 transition-[border-color,background-color,transform] duration-200 hover:border-brass/65 hover:bg-forest-card active:scale-[0.99]"
            >
              <GothicCorners className="text-brass/45 transition-colors duration-200 group-hover:text-brass/85" />
              <div>
                <h3 className="font-display text-2xl font-normal text-bone">{style.label}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {style.shortDescription}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors group-hover:text-bone">
                <span>Подробнее</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Placements Directory («По зонам тела») */}
      <section
        aria-labelledby="placements-directory-heading"
        className="mt-12 border-t border-brass/20 pt-10 sm:mt-16 sm:pt-12"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="placements-directory-heading"
              className="font-display text-2xl font-normal text-bone sm:text-3xl"
            >
              По зонам тела
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Подробно о посадке эскиза, ощущениях во время сеанса и особенностях заживления на
              разных участках тела.
            </p>
          </div>
          <Link
            to="/guides/bolno-li-delat-tatu/"
            className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
          >
            <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
              Карта боли по зонам
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACEMENT_LIST.map((place) => (
            <Link
              key={place.slug}
              to={place.path}
              className="group relative flex flex-col justify-between border border-brass/24 bg-bark-espresso/70 p-5 transition-[border-color,background-color,transform] duration-200 hover:border-brass/65 hover:bg-bark-espresso active:scale-[0.99]"
            >
              <GothicCorners className="text-brass/40 transition-colors duration-200 group-hover:text-brass/80" />
              <div>
                <h3 className="font-display text-2xl font-normal text-bone">{place.navLabel}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{place.shortDescription}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors group-hover:text-bone">
                <span>Смотреть зону</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Practical Editorial Block with Internal Links */}
      <section
        aria-labelledby="works-process-heading"
        className="mt-14 border-t border-brass/22 pt-12 sm:mt-20 sm:pt-14"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            <h2
              id="works-process-heading"
              className="font-display text-3xl font-normal text-bone sm:text-4xl"
            >
              Индивидуальные эскизы и свободные флеши
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Каждая композиция разрабатывается с оглядкой на анатомию и масштаб, чтобы татуировка
              выглядела цельно не только в день сеанса, но и спустя годы. Вы можете прийти со своей
              идеей, фотографиями растений, архитектурными референсами или выбрать готовый авторский
              флеш, который не повторяется на других клиентах.
            </p>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Сеансы проходят в спокойном формате один на один в тату-коворкинге «
              {SITE_CONFIG.studio.spaceName}» ({SITE_CONFIG.metro}) в Санкт-Петербурге по
              предварительной записи. Перед встречей мы согласовываем примерный размер, расположение
              и ориентир по стоимости, а после работы вы получаете подробные рекомендации по
              заживлению.
            </p>
          </div>

          <div className="relative flex flex-col justify-between gap-4 border border-brass/28 bg-bark-espresso/70 p-6 lg:col-span-5">
            <GothicCorners className="text-brass/50" />
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-normal text-bone">Полезные разделы</h3>
              <p className="text-xs leading-relaxed text-muted">
                Если вы планируете первую запись или хотите заранее сориентироваться по бюджету и
                подготовке к сеансу, посмотрите подробные памятки.
              </p>
            </div>

            <nav aria-label="Полезные страницы" className="flex flex-col gap-0.5 pt-1">
              <Link
                to="/prices/"
                onClick={() => trackGoal('view_prices')}
                className="group inline-flex min-h-[44px] w-fit items-center text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors duration-150 hover:text-brass"
              >
                <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                  Цены на тату и вилка по размерам
                </span>
              </Link>
              <Link
                to="/care/"
                className="group inline-flex min-h-[44px] w-fit items-center text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors duration-150 hover:text-brass"
              >
                <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                  Подготовка к сеансу и уход за тату
                </span>
              </Link>
              <Link
                to="/about/"
                className="group inline-flex min-h-[44px] w-fit items-center text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors duration-150 hover:text-brass"
              >
                <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                  О мастере и пространстве у {SITE_CONFIG.metro}
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <SpecimenLightbox
            works={visibleWorks}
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

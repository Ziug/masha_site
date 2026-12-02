import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { EngravedCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { COPY } from '../config/siteConfig';
import { STYLE_LIST } from '../data/styles';
import { WORKS, type TattooWork, type WorkCategory } from '../data/works';
import { Link } from '../router';
import { getRouteByPath } from '../routes';

const SpecimenLightbox = lazy(() =>
  import('../components/SpecimenLightbox').then((mod) => ({ default: mod.SpecimenLightbox }))
);

const GALLERY_CARD_SIZES = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px';

type FilterValue = 'all' | WorkCategory;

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

export function WorksPage() {
  const route = getRouteByPath('/works/');
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visibleWorks = useMemo(() => {
    if (activeCategory === 'all') return WORKS;
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = useCallback((index: number, trigger?: HTMLElement | null) => {
    if (trigger) lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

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
          В этом архиве собраны выполненные татуировки в четырёх основных направлениях: тёмная
          ботаника, шипастый органичный орнамент, тонкая чёрная графика и гравюрная иллюстрация.
          Каждая работа строится с вниманием к естественным линиям тела, чистому негативному
          пространству и спокойному контрасту, который сохраняет читаемость после заживления.
        </p>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Все фотографии показаны без искажающих фильтров, чтобы можно было честно оценить
          толщину контура, плотность чёрного пигмента и мягкость теней. Нажмите на любую
          карточку, чтобы рассмотреть детали в полном размере и перейти между работами.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section aria-label="Галерея работ">
        <div
          className="mb-8 flex flex-wrap gap-2 sm:mb-10"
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
                className={`min-h-[42px] border px-4 text-xs tracking-[0.06em] transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                  isSelected
                    ? 'border-brass/80 bg-brass/15 text-bone'
                    : 'border-border-moss bg-transparent text-muted hover:border-brass/45 hover:text-bone'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Engraved Gallery Grid */}
        <div
          id="works-gallery-panel"
          role="tabpanel"
          aria-labelledby={`works-tab-${activeCategory}`}
          className={`grid gap-6 sm:gap-7 ${gridColumnsClass}`}
        >
          {visibleWorks.map((work, idx) => (
            <article
              key={work.id}
              className="engraved-frame group relative flex flex-col bg-bark-espresso/90 p-2.5 shadow-[0_18px_42px_rgba(0,0,0,0.4)] transition-[border-color,transform] duration-200 hover:border-brass/55 sm:p-3"
            >
              <EngravedCorners className="text-brass/55 transition-colors duration-200 group-hover:text-brass" />

              <button
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`${COPY.works.lightbox.zoomIn}: ${work.title}, ${work.placement}`}
                className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4"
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
                    className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-brass/40 bg-forest-deep/85 text-bone/90 backdrop-blur-xs transition-[border-color,background-color] duration-150 group-hover:border-brass group-hover:bg-forest-deep"
                  >
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                  <div>
                    <h2 className="font-display text-2xl leading-snug font-normal text-bone">
                      {work.title}
                    </h2>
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

      <LaceDivider className="my-14 sm:my-20" />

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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STYLE_LIST.map((style) => (
            <Link
              key={style.slug}
              to={style.path}
              className="engraved-frame group relative flex flex-col justify-between bg-forest-card/75 p-5 transition-[border-color,background-color,transform] duration-200 hover:border-brass/60 hover:bg-forest-card active:scale-[0.99]"
            >
              <EngravedCorners className="text-brass/45 transition-colors duration-200 group-hover:text-brass/80" />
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

      {/* Practical Editorial Block with Internal Links */}
      <section
        aria-labelledby="works-process-heading"
        className="mt-14 border-t border-brass/20 pt-12 sm:mt-20 sm:pt-14"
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
              Сеансы проходят в спокойной приватной студии в Санкт-Петербурге по предварительной
              записи. Перед встречей мы согласовываем примерный размер, расположение и ориентир по
              стоимости, а после работы вы получаете подробные рекомендации по заживлению.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 border border-brass/25 bg-bark-espresso/60 p-6 lg:col-span-5">
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-normal text-bone">Полезные разделы</h3>
              <p className="text-xs leading-relaxed text-muted">
                Если вы планируете первую запись или хотите заранее сориентироваться по бюджету и
                подготовке к сеансу, посмотрите подробные памятки.
              </p>
            </div>

            <nav aria-label="Полезные страницы" className="flex flex-col gap-3 pt-2">
              <Link
                to="/prices/"
                className="editorial-link w-fit py-1 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors hover:text-brass"
              >
                Цены на тату и вилка по размерам
              </Link>
              <Link
                to="/care/"
                className="editorial-link w-fit py-1 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors hover:text-brass"
              >
                Подготовка к сеансу и уход за тату
              </Link>
              <Link
                to="/about/"
                className="editorial-link w-fit py-1 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-colors hover:text-brass"
              >
                О мастере и приватной студии в СПб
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
          />
        </Suspense>
      )}
    </PageShell>
  );
}

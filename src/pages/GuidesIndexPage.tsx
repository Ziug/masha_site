import { ArrowUpRight, Clock } from 'lucide-react';
import { GothicCorners, LaceTrim } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { GUIDE_LIST } from '../data/guides';
import { PLACEMENT_LIST } from '../data/placements';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';

function getGuideGridSpan(index: number, total: number): string {
  if (total === 5) {
    if (index < 3) return 'lg:col-span-2';
    if (index === 3) return 'lg:col-span-3';
    return 'sm:col-span-2 lg:col-span-3';
  }
  return '';
}

export function GuidesIndexPage() {
  return (
    <PageShell
      title="Гид по татуировкам"
      subtitle="Спокойные и честные статьи о первом опыте, карте боли, заживлении по дням, символике цветов и стоимости татуировки."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Гид' },
      ]}
      maxWidthClass="max-w-6xl"
      bookingCtaHeading="Остались личные вопросы перед записью?"
      bookingCtaText="Если в статьях не нашлось ответа на ваш случай, напишите в Telegram — спокойно разберём идею, зону и подготовку к сеансу в Санкт-Петербурге."
    >
      {/* Editorial Intro */}
      <section aria-label="О разделе" className="mb-10 max-w-3xl space-y-4 sm:mb-12">
        <p className="text-sm leading-relaxed text-bone/90 sm:text-base">
          Здесь собраны практические материалы, которые помогают подготовиться к татуировке без
          лишней тревоги и мифов. В каждой статье — реальный опыт работы с кожей, понятные ориентиры
          по времени, ощущениям и уходу, а также ответы на самые частые вопросы перед сеансом.
        </p>
      </section>

      {/* 5 Editorial Guide Folio Cards (Balanced 3 + 2 on Desktop, Zero Orphans) */}
      <section aria-label="Статьи гида">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {GUIDE_LIST.map((guide, idx) => (
            <Link
              key={guide.slug}
              to={guide.path}
              className={`group relative flex flex-col justify-between border border-brass/28 bg-bark-espresso/88 p-6 shadow-[0_18px_46px_rgba(0,0,0,0.42)] transition-[border-color,background-color,transform] duration-200 hover:border-brass/70 hover:bg-bark-espresso active:scale-[0.99] sm:p-7 ${getGuideGridSpan(idx, GUIDE_LIST.length)}`}
            >
              <GothicCorners className="text-brass/50 transition-colors duration-200 group-hover:text-brass" />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl leading-none text-brass/70 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-sage">
                    <Clock className="h-3.5 w-3.5 text-brass/75" strokeWidth={1.6} />
                    <span>{guide.readingTime}</span>
                  </span>
                </div>

                <h2 className="font-display mt-4 text-2xl leading-snug font-normal text-bone sm:text-3xl">
                  {guide.h1}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{guide.excerpt}</p>
              </div>

              <span className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 border-t border-brass/18 pt-4 text-xs font-medium tracking-[0.09em] text-brass uppercase transition-colors group-hover:text-bone">
                <span>Читать статью</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <LaceTrim className="my-14 sm:my-18" />

      {/* Placement & Practical Cross-Links */}
      <section aria-labelledby="guides-zones-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2
            id="guides-zones-heading"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Разбор по зонам тела
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
            Если вы уже присматриваетесь к конкретному участку тела, посмотрите отдельные страницы с
            примерами работ, уровнем ощущений и советами по посадке эскиза.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PLACEMENT_LIST.map((place) => (
              <Link
                key={place.slug}
                to={place.path}
                className="flex min-h-[46px] items-center justify-center border border-brass/28 bg-forest-card/75 px-3 text-xs font-medium tracking-[0.06em] text-bone uppercase transition-[border-color,color,transform] duration-150 hover:border-brass hover:text-brass active:scale-[0.98]"
              >
                {place.navLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative border border-brass/24 bg-forest-card/65 p-6 lg:col-span-5">
          <GothicCorners className="text-brass/45" />
          <h3 className="font-display text-2xl font-normal text-bone">Полезные страницы</h3>
          <nav aria-label="Быстрые ссылки" className="mt-3 flex flex-col gap-0.5 text-sm">
            <Link to="/works/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
              Архив выполненных работ
            </Link>
            <Link
              to="/prices/"
              onClick={() => trackGoal('view_prices')}
              className="editorial-link min-h-[44px] text-bone hover:text-brass"
            >
              Цены на тату в Санкт-Петербурге
            </Link>
            <Link to="/care/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
              Краткая памятка по уходу
            </Link>
            <Link to="/contacts/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
              Адрес и карта студии у м. Достоевская
            </Link>
          </nav>
        </div>
      </section>
    </PageShell>
  );
}

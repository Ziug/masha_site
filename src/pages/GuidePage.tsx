import { useMemo } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { GothicCorners, LaceTrim } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { SITE_CONFIG } from '../config/siteConfig';
import { getRelatedGuides, GUIDES_DATA, type GuideSlug } from '../data/guides';
import { Link } from '../router';

export interface GuidePageProps {
  slug: GuideSlug;
}

export function GuidePage({ slug }: GuidePageProps) {
  const guide = GUIDES_DATA[slug];
  const relatedGuides = useMemo(() => getRelatedGuides(guide.relatedSlugs), [guide.relatedSlugs]);

  return (
    <PageShell
      title={guide.h1}
      subtitle={guide.subtitle}
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Гид', to: '/guides/' },
        { label: guide.shortTitle },
      ]}
      maxWidthClass="max-w-5xl"
      bookingCtaHeading={guide.bookingCtaHeading}
      bookingCtaText={guide.bookingCtaText}
    >
      {/* Quiet Article Meta Ledger (zero middots, zero slashes) */}
      <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-brass/18 pb-5 text-xs text-muted">
        <span className="text-bone/90">Автор: тату-мастер {SITE_CONFIG.artistName}</span>
        <span aria-hidden="true" className="h-3 w-px bg-brass/35" />
        <span className="inline-flex items-center gap-1.5 text-sage">
          <Clock className="h-3.5 w-3.5 text-brass/80" strokeWidth={1.6} />
          <span>{guide.readingTime}</span>
        </span>
        <span aria-hidden="true" className="h-3 w-px bg-brass/35" />
        <time dateTime={guide.dateModified} className="tabular-nums">
          Обновлено: 4 декабря 2026
        </time>
      </div>

      {/* Article Layout: Lead + Engraved Table of Contents */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-7">
          {guide.leadParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'text-sm leading-relaxed text-bone/92 sm:text-base'
                  : 'text-sm leading-relaxed text-muted sm:text-base'
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <nav
          aria-label="Содержание статьи"
          className="relative h-fit border border-brass/28 bg-bark-espresso/80 p-5 sm:p-6 lg:col-span-5"
        >
          <GothicCorners className="text-brass/50" />
          <p className="text-[11px] font-medium tracking-[0.12em] text-brass uppercase">
            Содержание
          </p>
          <ol className="mt-3.5 space-y-1">
            {guide.sections.map((section, idx) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex min-h-[40px] items-baseline gap-2.5 py-1.5 text-xs leading-snug text-bone/85 transition-colors duration-150 hover:text-brass sm:text-sm"
                >
                  <span className="font-display text-sm text-brass/75 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="border-b border-transparent pb-px transition-colors duration-150 group-hover:border-brass/50">
                    {section.heading}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#guide-faq"
                className="group flex min-h-[40px] items-baseline gap-2.5 py-1.5 text-xs leading-snug text-bone/85 transition-colors duration-150 hover:text-brass sm:text-sm"
              >
                <span className="font-display text-sm text-brass/75 tabular-nums">
                  {String(guide.sections.length + 1).padStart(2, '0')}
                </span>
                <span className="border-b border-transparent pb-px transition-colors duration-150 group-hover:border-brass/50">
                  Частые вопросы
                </span>
              </a>
            </li>
          </ol>
        </nav>
      </div>

      <LaceTrim className="my-12 sm:my-16" />

      {/* Article Body */}
      <article className="max-w-3xl space-y-12 sm:space-y-14">
        {guide.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-24 space-y-4 border-b border-brass/16 pb-10 last:border-b-0 last:pb-0 sm:pb-12"
          >
            <h2
              id={`${section.id}-heading`}
              className="font-display text-2xl leading-tight font-normal text-bone sm:text-3xl lg:text-[2.15rem]"
            >
              {section.heading}
            </h2>

            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-sm leading-relaxed text-muted sm:text-base">
                {paragraph}
              </p>
            ))}

            {section.subsections && section.subsections.length > 0 && (
              <div className="space-y-6 pt-2">
                {section.subsections.map((sub) => (
                  <div key={sub.heading} className="space-y-2.5">
                    <h3 className="font-display text-xl font-normal text-bone sm:text-2xl">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs.map((subP, spIdx) => (
                      <p key={spIdx} className="text-sm leading-relaxed text-muted sm:text-base">
                        {subP}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-3 border-l border-brass/35 pl-5 pt-1">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm leading-relaxed text-bone/90 sm:text-base">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto border border-brass/25 bg-forest-card/75">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-brass/25 bg-bark-espresso/85">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-4 py-3 text-[11px] font-medium tracking-[0.09em] text-brass uppercase"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brass/14">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0
                                ? 'whitespace-nowrap font-medium text-bone tabular-nums'
                                : cIdx === 1
                                  ? 'text-brass tabular-nums'
                                  : 'text-muted'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <aside className="relative border border-brass/30 bg-bark-espresso/85 p-5 sm:p-6">
                <GothicCorners className="text-brass/45" />
                <p className="text-xs font-medium tracking-[0.1em] text-brass uppercase">
                  {section.callout.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-bone/88">
                  {section.callout.body}
                </p>
              </aside>
            )}

            {section.links && section.links.length > 0 && (
              <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2">
                {section.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.07em] text-brass uppercase transition-colors duration-150 hover:text-bone"
                  >
                    <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}
      </article>

      {/* Guide FAQ (Synced 1:1 with FAQPage JSON-LD) */}
      <section
        id="guide-faq"
        aria-labelledby="guide-faq-heading"
        className="mt-14 scroll-mt-24 sm:mt-20"
      >
        <h2
          id="guide-faq-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Частые вопросы
        </h2>
        <dl className="mt-6 divide-y divide-brass/20 border-t border-b border-brass/20">
          {guide.faq.map((item) => (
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

      {/* Related Guides */}
      <section aria-labelledby="related-guides-heading" className="mt-14 sm:mt-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="related-guides-heading"
            className="font-display text-3xl font-normal text-bone sm:text-4xl"
          >
            Другие статьи гида
          </h2>
          <Link
            to="/guides/"
            className="group inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
          >
            <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
              Все статьи
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {relatedGuides.map((rel) => (
            <Link
              key={rel.slug}
              to={rel.path}
              className="group relative flex flex-col justify-between border border-brass/25 bg-forest-card/70 p-5 transition-[border-color,background-color,transform] duration-200 hover:border-brass/65 hover:bg-forest-card active:scale-[0.99]"
            >
              <GothicCorners className="text-brass/45 transition-colors duration-200 group-hover:text-brass/85" />
              <div>
                <p className="text-[11px] tracking-[0.08em] text-sage uppercase">
                  {rel.readingTime}
                </p>
                <h3 className="font-display mt-2 text-2xl leading-snug font-normal text-bone">
                  {rel.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{rel.excerpt}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors group-hover:text-bone">
                <span>Читать</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

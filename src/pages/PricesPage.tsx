import { useEffect } from 'react';
import { ArrowUpRight, Check, Send } from 'lucide-react';
import { GothicCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { PRICE_TIERS, SITE_CONFIG } from '../config/siteConfig';
import { PRICES_FAQ } from '../data/faqs';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';

const POPULAR_ZONES = [
  {
    zone: 'Запястье',
    typicalSize: 'до 5 см или 5–7 см',
    priceRange: '4 000 – 6 000 ₽',
    note: 'Обычно выбирают миниатюру: тонкую ветвь, символ или аккуратную графику с небольшим отступом от сгиба кисти.',
    linkTo: '/mesta/na-ruke/',
    linkLabel: 'Тату на руке',
  },
  {
    zone: 'Предплечье',
    typicalSize: '8–15 см',
    priceRange: '6 000 – 11 000 ₽',
    note: 'Ровная спокойная кожа подходит для тонкой графики, гравюрных миниатюр, вертикальных цветов и браслетов.',
    linkTo: '/mesta/na-ruke/',
    linkLabel: 'Подробнее о зоне',
  },
  {
    zone: 'Плечо',
    typicalSize: '10–15+ см',
    priceRange: 'от 9 000 ₽',
    note: 'Удобная зона для шипастого орнамента, гравюры и ботаники, которые естественно огибают рельеф руки.',
    linkTo: '/mesta/na-pleche/',
    linkLabel: 'Тату на плече',
  },
  {
    zone: 'Шея',
    typicalSize: 'до 5–10 см',
    priceRange: '4 000 – 8 000 ₽',
    note: 'Тонкая графика или миниатюра с учётом высокой чувствительности и подвижности кожи; крупные проекты считаются отдельно.',
    linkTo: '/mesta/na-shee/',
    linkLabel: 'Тату на шее',
  },
] as const;

const INCLUDED_ITEMS = [
  {
    title: 'Консультация и композиция',
    text: 'Помогаю выбрать удачное расположение, масштаб и направление линий, чтобы рисунок гармонично двигался вместе с телом.',
  },
  {
    title: 'Индивидуальный эскиз',
    text: 'Рисую композицию под вашу анатомию или адаптирую выбранный свободный флеш так, чтобы он точно сел на выбранную зону.',
  },
  {
    title: 'Стерильные расходники',
    text: 'Одноразовые картриджи и иглы, барьерная защита оборудования и качественные чёрные пигменты, которые спокойно ведут себя в коже.',
  },
  {
    title: 'Заживление и памятка',
    text: 'Закрываю свежую работу заживляющей плёнкой или повязкой, выдаю понятную инструкцию и остаюсь на связи на весь период заживления.',
  },
] as const;

export function PricesPage() {
  useEffect(() => {
    trackGoal('view_prices');
  }, []);

  return (
    <PageShell
      title="Цены на тату в СПб"
      subtitle={`Прозрачная ориентировочная стоимость по размерам в Санкт-Петербурге, ${SITE_CONFIG.studio.metro}. Приватная работа один на один, точная сумма всегда согласовывается до сеанса.`}
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Цены' },
      ]}
      bookingCtaHeading="Рассчитать стоимость проекта"
      bookingCtaText="Пришлите идею, примерный размер в сантиметрах и зону тела в Telegram, чтобы получить точный расчёт и подобрать удобную дату."
    >
      {/* Intro & Artist Disclaimer */}
      <section aria-labelledby="prices-overview" className="space-y-4">
        <h2 id="prices-overview" className="sr-only">
          Примерная стоимость по размерам
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-bone/90 sm:text-base">
          {SITE_CONFIG.pricing.disclaimer}
        </p>

        {/* 4 Real Engraved Folio Price Brackets */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICE_TIERS.map((tier, index) => (
            <article
              key={tier.id}
              className="engraved-frame relative flex flex-col justify-between bg-bark-espresso/90 p-5 shadow-[0_20px_48px_rgba(0,0,0,0.44)] sm:p-6"
            >
              <GothicCorners className="text-brass/65" />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-xs font-medium tracking-[0.1em] text-sage uppercase tabular-nums">
                    {tier.range}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl leading-none text-brass/30 tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-normal text-bone sm:text-[1.65rem]">
                  {tier.label}
                </h3>
                <p className="mt-4 text-lg font-medium tracking-[-0.01em] text-brass tabular-nums sm:text-xl">
                  {tier.priceRangeFull}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{tier.description}</p>
              </div>

              <div className="relative z-10 mt-6 border-t border-brass/20 pt-3">
                <Link
                  to="/#booking"
                  className="editorial-link min-h-[44px] text-xs font-medium tracking-[0.1em] text-bone uppercase transition-colors duration-150 hover:text-brass"
                >
                  Обсудить эскиз
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Low-Friction Quick Quote CTA Bar */}
        <div className="engraved-frame relative mt-8 flex flex-col gap-5 bg-forest-card/85 p-6 shadow-[0_18px_44px_rgba(0,0,0,0.38)] sm:p-7 lg:flex-row lg:items-center lg:justify-between">
          <GothicCorners className="text-brass/60" />
          <div className="relative z-10 max-w-2xl">
            <p className="font-display text-2xl font-normal text-bone sm:text-[1.7rem]">
              Пришлите идею и примерный размер — назову точную цену за 5 минут
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Достаточно указать зону тела, ориентир в сантиметрах и приложить 1–2 референса.
              Расчёт ни к чему не обязывает.
            </p>
          </div>
          <div className="relative z-10 flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <a
              href={SITE_CONFIG.socials.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGoal('click_telegram', { source: 'prices_quote' })}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-bone/35 bg-bone px-6 text-xs font-medium tracking-[0.12em] text-forest-deep uppercase transition-[background-color,transform] duration-150 hover:bg-vellum active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              <span>Узнать точную цену</span>
            </a>
          </div>
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Popular Zones Price Reference Ledger */}
      <section aria-labelledby="zones-heading">
        <h2 id="zones-heading" className="font-display text-3xl font-normal text-bone sm:text-4xl">
          Ориентир по популярным зонам
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Итоговая сумма всегда считается по конкретному эскизу, но по привычным для каждой зоны
          размерам удобно оценить бюджет заранее.
        </p>

        <div className="mt-7 divide-y divide-brass/20 border-t border-b border-brass/20">
          {POPULAR_ZONES.map((item) => (
            <article
              key={item.zone}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="md:col-span-3">
                <h3 className="font-display text-2xl font-normal text-bone">{item.zone}</h3>
                <p className="mt-1 text-xs tracking-[0.08em] text-sage uppercase tabular-nums">
                  {item.typicalSize}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted md:col-span-5">{item.note}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 md:col-span-4 md:flex-col md:items-end md:justify-start md:gap-1 md:pt-0">
                <p className="text-base font-medium text-brass tabular-nums sm:text-lg">
                  {item.priceRange}
                </p>
                <Link
                  to={item.linkTo}
                  className="group inline-flex min-h-[44px] items-center gap-1 text-xs font-medium tracking-[0.08em] text-bone/90 uppercase transition-colors duration-150 hover:text-brass"
                >
                  <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-brass">
                    {item.linkLabel}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-brass/80" strokeWidth={1.6} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
          Для более крупных ботанических и орнаментальных композиций от 12–15 см часто выбирают
          бедро — подробнее о масштабе и посадке на странице{' '}
          <Link
            to="/mesta/na-bedre/"
            className="editorial-link text-bone transition-colors duration-150 hover:text-brass"
          >
            тату на бедре
          </Link>
          .
        </p>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* What is included */}
      <section aria-labelledby="included-heading">
        <h2
          id="included-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Что входит в стоимость сеанса
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          В цену уже заложено всё необходимое для спокойного, безопасного сеанса и аккуратного
          заживления без скрытых доплат за расходные материалы.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {INCLUDED_ITEMS.map((item) => (
            <div
              key={item.title}
              className="border border-border-moss bg-forest-card/90 p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-brass/65 text-brass"
                >
                  <Check className="h-3 w-3" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="text-sm font-medium tracking-[0.04em] text-bone uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Factors, Prepayment & Touch-ups */}
      <section aria-labelledby="factors-heading" className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <h2
            id="factors-heading"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            От чего зависит итоговая цена
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Две татуировки одинакового размера могут требовать разного времени работы. На стоимость
            влияют плотность чёрного закраса, количество тонкой гравюрной штриховки и сложность
            рельефа выбранной зоны.
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Работа на рёбрах, шее, кистях или сгибах требует более деликатного темпа и точности, чем
            ровная поверхность предплечья или бедра. Все детали мы спокойно проговариваем заранее,
            чтобы вы понимали финальную сумму до начала сеанса.
          </p>
          <div className="pt-1">
            <Link
              to="/guides/skolko-stoit-tatu/"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-brass uppercase transition-colors duration-150 hover:text-bone"
            >
              <span className="border-b border-brass/35 pb-0.5 transition-colors duration-150 group-hover:border-bone">
                Подробно о том, из чего складывается цена татуировки
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl font-normal text-bone sm:text-3xl">
            Предоплата и коррекция
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Для закрепления даты вносится предоплата, которая вычитается из стоимости работы в день
            визита. Если планы изменились, сеанс можно перенести с сохранением предоплаты, предупредив
            заранее. Подробности указаны в{' '}
            <Link
              to="/terms/"
              className="editorial-link text-bone transition-colors duration-150 hover:text-brass"
            >
              правилах записи
            </Link>
            .
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Качество заживления напрямую зависит от первых двух недель ухода. Ознакомьтесь с{' '}
            <Link
              to="/care/"
              className="editorial-link text-bone transition-colors duration-150 hover:text-brass"
            >
              памяткой по подготовке и уходу
            </Link>
            , чтобы пигмент лёг ровно с первого раза.
          </p>
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Concise FAQ synced with FAQPage JSON-LD */}
      <section aria-labelledby="prices-faq-heading">
        <h2
          id="prices-faq-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Частые вопросы о стоимости
        </h2>
        <div className="mt-7 divide-y divide-brass/20 border-t border-b border-brass/20">
          {PRICES_FAQ.map((item) => (
            <article key={item.question} className="py-5">
              <h3 className="text-base font-medium text-bone">{item.question}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>

        {/* Helpful Internal Navigation */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
          <Link to="/works/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Смотреть портфолио работ
          </Link>
          <Link
            to="/styles/botanika/"
            className="editorial-link min-h-[44px] text-bone hover:text-brass"
          >
            Ботанические тату
          </Link>
          <Link to="/care/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Подготовка и уход
          </Link>
          <Link to="/terms/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Правила записи и сеанса
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

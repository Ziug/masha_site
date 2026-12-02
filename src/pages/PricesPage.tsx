import { useEffect } from 'react';
import { Check } from 'lucide-react';
import { EngravedCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';

const PRICE_BRACKETS = [
  {
    name: 'Небольшая тату',
    size: '5–9 см',
    price: '4 000 – 5 000 ₽',
    description:
      'Аккуратные ботанические ветви, миниатюрная графика, символы и лаконичный орнамент. Хорошо ложатся на запястье, предплечье, ключицу, шею или щиколотку.',
  },
  {
    name: 'Средняя тату',
    size: '10–18 см',
    price: '6 000 – 8 000 ₽',
    description:
      'Выразительные композиции из цветов, шипастый орнамент, тёмная графика или гравюрная иллюстрация. Подходят для плеча, предплечья, голени, рёбер и спины.',
  },
  {
    name: 'Крупная тату',
    size: '18+ см',
    price: '9 000 – 11 000 ₽',
    description:
      'Масштабные проекты, выстроенные по линиям бедра, руки или торса. Очень сложные многочасовые композиции рассчитываются индивидуально после обсуждения эскиза.',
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

const PRICE_FAQ = [
  {
    question: 'Как узнать точную стоимость моей идеи?',
    answer:
      'Напишите в Telegram и пришлите примерный размер в сантиметрах, место нанесения и пару референсов или описание настроения. Я сориентирую по точной цене и времени сеанса до записи.',
  },
  {
    question: 'Нужна ли предоплата для бронирования даты?',
    answer:
      'Да, запись подтверждается предоплатой. Она полностью входит в итоговую стоимость татуировки и учитывается при расчёте в день сеанса. Подробные условия переноса собраны в правилах записи.',
  },
  {
    question: 'Сколько стоит работа по готовому флешу?',
    answer:
      'Свободные эскизы и флеши также укладываются в указанные диапазоны по размеру, а иногда выходят немного выгоднее за счёт уже готовой композиции. Актуальные флеши публикуются в Telegram и Instagram.',
  },
  {
    question: 'Входит ли коррекция в стоимость?',
    answer:
      'После полного заживления через 4 недели мы оцениваем результат. При бережном уходе работа обычно заживает ровно без доработок, а если потребуется локальная коррекция, её условия обсуждаются отдельно и остаются минимальными.',
  },
] as const;

export function PricesPage() {
  useEffect(() => {
    trackGoal('view_prices');
  }, []);

  return (
    <PageShell
      title="Цены на тату в СПб"
      subtitle="Прозрачная ориентировочная стоимость по размерам в приватной студии в Санкт-Петербурге. Точная сумма всегда согласовывается до сеанса."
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
          Важно помнить, что итоговая цена может меняться в зависимости от сложности, детализации и
          размера работы. Ниже представлена примерная стоимость, на которую можно ориентироваться при
          планировании сеанса в Санкт-Петербурге.
        </p>

        {/* 3 Price Brackets */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRICE_BRACKETS.map((item) => (
            <article
              key={item.name}
              className="engraved-frame relative flex flex-col justify-between bg-bark-espresso/85 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.34)]"
            >
              <EngravedCorners className="text-brass/55" />
              <div>
                <p className="text-xs font-medium tracking-[0.1em] text-sage uppercase">
                  {item.size}
                </p>
                <h3 className="font-display mt-2 text-2xl font-normal text-bone sm:text-[1.75rem]">
                  {item.name}
                </h3>
                <p className="mt-4 text-xl font-medium tracking-[-0.01em] text-brass tabular-nums sm:text-2xl">
                  {item.price}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>

              <div className="mt-6 border-t border-brass/20 pt-4">
                <Link
                  to="/#booking"
                  className="editorial-link text-xs font-medium tracking-[0.1em] text-bone uppercase transition-colors duration-150 hover:text-brass"
                >
                  Обсудить эскиз
                </Link>
              </div>
            </article>
          ))}
        </div>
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
              className="border border-border-moss bg-forest-card/85 p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-brass/60 text-brass"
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

      {/* Concise FAQ */}
      <section aria-labelledby="prices-faq-heading">
        <h2
          id="prices-faq-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Частые вопросы о стоимости
        </h2>
        <div className="mt-7 divide-y divide-brass/20 border-t border-b border-brass/20">
          {PRICE_FAQ.map((item) => (
            <article key={item.question} className="py-5">
              <h3 className="text-base font-medium text-bone">{item.question}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>

        {/* Helpful Internal Navigation */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <Link to="/works/" className="editorial-link text-bone hover:text-brass">
            Смотреть портфолио работ
          </Link>
          <Link to="/styles/botanika/" className="editorial-link text-bone hover:text-brass">
            Ботанические тату
          </Link>
          <Link to="/care/" className="editorial-link text-bone hover:text-brass">
            Подготовка и уход
          </Link>
          <Link to="/terms/" className="editorial-link text-bone hover:text-brass">
            Правила записи и сеанса
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

import { EngravedCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { Link } from '../router';

const PREP_ITEMS = [
  {
    title: 'Сон и питание',
    body: 'Хорошо выспитесь накануне и плотно поешьте за 1–2 часа до визита. Сытый и отдохнувший организм значительно спокойнее переносит сеанс.',
  },
  {
    title: 'Без алкоголя и энергетиков',
    body: 'За 24–48 часов исключите алкоголь, а в день сеанса ограничьте крепкий кофе и энергетики. Они усиливают кровоточивость и мешают коже принимать пигмент.',
  },
  {
    title: 'Состояние кожи',
    body: 'За несколько дней до записи увлажняйте зону будущей татуировки обычным кремом, не загорайте и не используйте агрессивные скрабы. Волосы в зоне нанесения лучше доверить мастеру перед сеансом.',
  },
  {
    title: 'Одежда и вещи с собой',
    body: 'Наденьте свободную удобную одежду тёмных оттенков, которая открывает доступ к нужной зоне и не будет натирать свежую работу. Возьмите с собой паспорт, воду и при желании наушники.',
  },
] as const;

const HEALING_STAGES = [
  {
    period: 'Неделя 1',
    title: 'Первичное восстановление',
    text: 'В первые 1–2 дня возможны лёгкое покраснение, тепло в области рисунка и выделение сукровицы. К концу недели кожа начинает мягко обновляться и слегка стягиваться.',
  },
  {
    period: 'Неделя 2',
    title: 'Шелушение и зуд',
    text: 'Верхний слой кожи сходит тонкой плёнкой. В этот период нельзя чесать рисунок и сдирать чешуйки руками, иначе можно повредить тонкие линии. Помогает регулярное тонкое увлажнение.',
  },
  {
    period: 'Недели 3–4',
    title: 'Усадка пигмента',
    text: 'Поверхность кожи полностью выравнивается, исчезает лёгкая матовость. Пигмент окончательно стабилизируется, и татуировка приобретает свой спокойный, естественный тон.',
  },
] as const;

const AVOID_LIST = [
  'Баня, сауна, хаммам и горячая ванна в течение 2–3 недель (разрешён только тёплый короткий душ).',
  'Бассейн, море и открытые водоёмы до полного заживления кожи.',
  'Интенсивные тренировки и сильное потоотделение в первые 5–7 дней после сеанса.',
  'Прямые солнечные лучи и солярий в первый месяц; в дальнейшем защищайте татуировку кремом с SPF 50.',
  'Алкоголь в первые два дня после работы, а также тесная синтетическая одежда, натирающая рисунок.',
] as const;

const CARE_FAQ = [
  {
    question: 'Можно ли принимать душ со свежей татуировкой?',
    answer:
      'Да, короткий тёплый душ разрешён с первого дня. Старайтесь не направлять сильную горячую струю прямо на рисунок и не распаривать кожу. После душа аккуратно промокните зону чистым бумажным полотенцем.',
  },
  {
    question: 'Под заживляющей плёнкой скопилась тёмная жидкость. Это нормально?',
    answer:
      'Да, в первые сутки под плёнкой собирается смесь сукровицы и излишков пигмента, из-за чего рисунок может казаться слегка размытым. Если плёнка герметична и не подтекает, ничего делать не нужно.',
  },
  {
    question: 'Какой крем выбрать для заживления?',
    answer:
      'Подойдут аптечные заживляющие средства с декспантенолом или специализированные тату-кремы без отдушек. Важно наносить крем очень тонким слоем, чтобы кожа могла дышать.',
  },
] as const;

export function CarePage() {
  return (
    <PageShell
      title="Подготовка и уход за тату"
      subtitle="Спокойная и понятная памятка, которая помогает комфортно пройти сеанс и сохранить чистоту тонких линий на годы."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Уход' },
      ]}
      bookingCtaHeading="Остались вопросы перед сеансом?"
      bookingCtaText="Напишите в Telegram, если нужно уточнить подготовку под конкретную зону, чувствительность кожи или подобрать удобную дату."
    >
      {/* Preparation */}
      <section aria-labelledby="prep-heading">
        <h2 id="prep-heading" className="font-display text-3xl font-normal text-bone sm:text-4xl">
          Подготовка за 24–48 часов до сеанса
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Хорошая подготовка делает сам процесс заметно комфортнее и помогает коже ровно принять
          пигмент. Ничего сложного не требуется, достаточно бережно отнестись к себе за пару дней до
          записи.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PREP_ITEMS.map((item) => (
            <article
              key={item.title}
              className="border border-border-moss bg-forest-card/85 p-5"
            >
              <h3 className="text-sm font-medium tracking-[0.06em] text-brass uppercase">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Two Aftercare Methods */}
      <section aria-labelledby="methods-heading">
        <h2
          id="methods-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Уход в первые дни после сеанса
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          После окончания работы мы выбираем наиболее подходящий способ заживления в зависимости от
          расположения татуировки, плотности закраса и чувствительности кожи.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="engraved-frame relative bg-bark-espresso/85 p-6">
            <EngravedCorners className="text-brass/55" />
            <h3 className="font-display text-2xl font-normal text-bone">Заживляющая плёнка</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Дышащая мембранная плёнка наклеивается в студии и носится 4–5 дней. Она надёжно
              защищает кожу от трения об одежду и внешней среды, поэтому в первые дни не требуется
              постоянная смена повязок.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              На 4–5 день плёнку нужно аккуратно снять под тёплой водой, оттягивая её вдоль кожи.
              Затем промыть татуировку мягким мылом без скрабов, промокнуть бумажным полотенцем и
              перейти к лёгкому увлажнению кремом 2–3 раза в день.
            </p>
          </article>

          <article className="engraved-frame relative bg-bark-espresso/85 p-6">
            <EngravedCorners className="text-brass/55" />
            <h3 className="font-display text-2xl font-normal text-bone">
              Классический уход с пелёнками
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Подходит для подвижных зон, крупных плотных работ или при индивидуальной реакции на
              клеевой слой. Первую повязку снимают дома через 3–4 часа после сеанса.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              В первые двое суток каждые 4–6 часов нужно аккуратно промывать татуировку прохладной
              водой с нейтральным мылом, промакивать одноразовым полотенцем, наносить тонкий слой
              заживляющего крема и фиксировать чистую впитывающую пелёнку. С третьего дня повязки
              убираются и остаётся только мягкое промывание и крем.
            </p>
          </article>
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Healing Timeline */}
      <section aria-labelledby="stages-heading">
        <h2 id="stages-heading" className="font-display text-3xl font-normal text-bone sm:text-4xl">
          Этапы заживления по неделям
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HEALING_STAGES.map((stage) => (
            <article
              key={stage.period}
              className="border border-border-bark bg-bark-espresso/60 p-5"
            >
              <p className="text-xs font-medium tracking-[0.1em] text-brass uppercase">
                {stage.period}
              </p>
              <h3 className="font-display mt-2 text-2xl font-normal text-bone">{stage.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* What to Avoid */}
      <section aria-labelledby="avoid-heading">
        <h2 id="avoid-heading" className="font-display text-3xl font-normal text-bone sm:text-4xl">
          Чего важно избегать
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Пока кожа восстанавливается, постарайтесь исключить распаривание, ультрафиолет и лишнее
          механическое воздействие на зону татуировки.
        </p>
        <ul className="mt-6 space-y-3 border-l border-brass/35 pl-5">
          {AVOID_LIST.map((item) => (
            <li key={item} className="text-sm leading-relaxed text-bone/90 sm:text-base">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Short FAQ & Internal Links */}
      <section aria-labelledby="care-faq-heading">
        <h2
          id="care-faq-heading"
          className="font-display text-3xl font-normal text-bone sm:text-4xl"
        >
          Частые вопросы по уходу
        </h2>
        <div className="mt-7 divide-y divide-brass/20 border-t border-b border-brass/20">
          {CARE_FAQ.map((item) => (
            <article key={item.question} className="py-5">
              <h3 className="text-base font-medium text-bone">{item.question}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <Link to="/prices/" className="editorial-link text-bone hover:text-brass">
            Цены на тату в СПб
          </Link>
          <Link to="/terms/" className="editorial-link text-bone hover:text-brass">
            Правила записи и противопоказания
          </Link>
          <Link to="/about/" className="editorial-link text-bone hover:text-brass">
            О мастере и студии
          </Link>
          <Link to="/#booking" className="editorial-link text-bone hover:text-brass">
            Перейти к записи
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

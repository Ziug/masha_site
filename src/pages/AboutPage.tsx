import { ExternalLink, MapPin, Send } from 'lucide-react';
import moodChrysanthemums from '../assets/mood/mood-chrysanthemums.webp';
import moodMoss from '../assets/mood/mood-moss.webp';
import moodRoses from '../assets/mood/mood-roses.webp';
import { EngravedCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { STYLE_LINKS } from '../routes';

const SESSION_STEPS = [
  {
    step: 'Этап 01',
    title: 'Идея и обсуждение',
    text: 'В переписке уточняем настроение, размер, расположение и референсы. Если нужна помощь с выбором зоны или стиля, спокойно подбираем вариант вместе.',
  },
  {
    step: 'Этап 02',
    title: 'Эскиз и примерка по анатомии',
    text: 'Готовлю рисунок под линии вашего тела. Перед началом сеанса прикладываем трансфер, оцениваем пропорции в движении и при необходимости корректируем масштаб.',
  },
  {
    step: 'Этап 03',
    title: 'Сеанс в спокойном ритме',
    text: 'Работаем один на один в тихой приватной студии. Можно делать перерывы, пить чай и не торопиться, чтобы процесс оставался комфортным.',
  },
  {
    step: 'Этап 04',
    title: 'Заживление и обратная связь',
    text: 'После завершения закрываю работу плёнкой или повязкой, рассказываю обо всех нюансах ухода и остаюсь на связи, пока татуировка полностью не заживёт.',
  },
] as const;

export function AboutPage() {
  return (
    <PageShell
      title="О мастере"
      subtitle="Маша, тату-мастер в Санкт-Петербурге. Ботанический блэкворк, органичный шипастый орнамент, тонкая графика и гравюрная штриховка."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'О мастере' },
      ]}
      bookingCtaHeading="Обсудить эскиз в Telegram"
      bookingCtaText="Расскажите о вашей идее или выберите готовый флеш. Подберём композицию под анатомию и удобное время для сеанса."
    >
      {/* Approach + Moodboard Composition */}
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
                className="inline-flex min-h-[44px] items-center border border-brass/35 bg-bark-espresso/75 px-4 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-[border-color,background-color] duration-150 hover:border-brass hover:bg-bark-elevated"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Arched & Engraved Moodboard Frames */}
        <div className="flex flex-col items-center gap-5 lg:col-span-5 lg:items-end">
          <div className="arch-frame w-full max-w-[280px] bg-bark-espresso/85 p-2.5 shadow-[0_20px_48px_rgba(0,0,0,0.4)]">
            <div className="aspect-[680/596] overflow-hidden rounded-t-[999px]">
              <img
                src={moodRoses}
                alt="Сухие бордовые розы в тёмных флаконах при тёплом свете"
                width={680}
                height={596}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover brightness-[0.9] contrast-[1.04]"
              />
            </div>
          </div>

          <div className="flex w-full max-w-[320px] items-end justify-center gap-4 lg:justify-end">
            <div className="engraved-frame relative w-28 shrink-0 bg-forest-card/85 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
              <div className="aspect-[196/210] overflow-hidden">
                <img
                  src={moodMoss}
                  alt="Фактура влажного мха на древесной коре"
                  width={196}
                  height={210}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover brightness-[0.9] contrast-[1.05]"
                />
              </div>
            </div>

            <div className="engraved-frame relative flex-1 bg-forest-card/85 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
              <EngravedCorners className="text-brass/45" />
              <div className="aspect-[480/368] overflow-hidden">
                <img
                  src={moodChrysanthemums}
                  alt="Тёмные хризантемы и свеча в камерной обстановке"
                  width={480}
                  height={368}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover brightness-[0.9] contrast-[1.05]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <LaceDivider className="my-12 sm:my-16" />

      {/* Private Studio & Sterility */}
      <section aria-labelledby="studio-heading" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="engraved-frame relative bg-bark-espresso/85 p-6">
          <EngravedCorners className="text-brass/55" />
          <h2
            id="studio-heading"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Пространство в центре Санкт-Петербурга
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Приём ведётся по предварительной записи в тату-коворкинге{' '}
            <span className="text-bone">{SITE_CONFIG.studio.spaceName}</span> по адресу{' '}
            <span className="text-bone">{SITE_CONFIG.studio.streetAddress}</span>. Спокойное,
            аккуратное пространство без суеты, где легко расслабиться во время сеанса.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Подробные ориентиры входа я дополнительно отправляю перед сеансом после подтверждения
            записи.
          </p>
          <div className="mt-5">
            <a
              href={SITE_CONFIG.studio.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-brass/40 bg-forest-deep/70 px-4 text-xs font-medium tracking-[0.08em] text-bone uppercase transition-[border-color,background-color] duration-150 hover:border-brass hover:bg-forest-deep"
            >
              <MapPin className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
              <span>Открыть на Яндекс Картах</span>
            </a>
          </div>
        </article>

        <article className="engraved-frame relative bg-bark-espresso/85 p-6">
          <EngravedCorners className="text-brass/55" />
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
        </article>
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
              className="border border-border-moss bg-forest-card/85 p-5"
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
            className="inline-flex min-h-[46px] items-center gap-2 border border-brass/55 bg-bark-espresso/85 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color] duration-150 hover:border-brass hover:bg-bark-elevated"
          >
            <Send className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
            <span>Telegram {SITE_CONFIG.socials.telegramHandle}</span>
          </a>
          <a
            href={SITE_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 border border-border-bark bg-forest-card/85 px-5 text-xs font-medium tracking-[0.1em] text-bone uppercase transition-[border-color,background-color] duration-150 hover:border-brass/75 hover:bg-bark-espresso"
          >
            <ExternalLink className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} />
            <span>Instagram {SITE_CONFIG.socials.instagramHandle}</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <Link to="/works/" className="editorial-link text-bone hover:text-brass">
            Все работы
          </Link>
          <Link to="/prices/" className="editorial-link text-bone hover:text-brass">
            Цены на тату
          </Link>
          <Link to="/care/" className="editorial-link text-bone hover:text-brass">
            Подготовка и уход
          </Link>
          <Link to="/terms/" className="editorial-link text-bone hover:text-brass">
            Правила записи
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

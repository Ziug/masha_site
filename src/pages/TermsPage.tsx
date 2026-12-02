import { EngravedCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { Link } from '../router';

const CONTRAINDICATIONS = [
  'Беременность и период грудного вскармливания.',
  'Повышенная температура, простуда, обострение хронических или инфекционных заболеваний.',
  'Кожные высыпания, воспаления, свежие ожоги или повреждения в зоне предполагаемой татуировки.',
  'Нарушения свёртываемости крови и серьёзные системные заболевания в стадии декомпенсации.',
  'Состояние алкогольного или иного опьянения в день сеанса.',
] as const;

export function TermsPage() {
  return (
    <PageShell
      title="Правила записи и сеанса"
      subtitle="Простые и прозрачные договорённости, которые помогают спокойно планировать работу и бережно относиться ко времени друг друга."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Правила записи' },
      ]}
      bookingCtaHeading="Готовы обсудить запись?"
      bookingCtaText="Если правила вам подходят, напишите в Telegram с идеей, примерным размером и удобными днями для сеанса в Санкт-Петербурге."
    >
      <div className="space-y-10 text-sm leading-relaxed text-muted sm:text-base">
        {/* 18+ */}
        <section aria-labelledby="terms-age" className="engraved-frame relative bg-bark-espresso/85 p-6">
          <EngravedCorners className="text-brass/55" />
          <h2 id="terms-age" className="font-display text-2xl font-normal text-bone sm:text-3xl">
            Возраст строго 18+
          </h2>
          <p className="mt-3">
            Татуировки выполняются исключительно совершеннолетним клиентам. На сеанс необходимо
            взять с собой оригинал паспорта для подтверждения возраста. Работа с несовершеннолетними
            не проводится, в том числе при наличии расписки или присутствии родителей.
          </p>
        </section>

        {/* Prepayment & Rescheduling */}
        <section aria-labelledby="terms-prepayment" className="space-y-3">
          <h2
            id="terms-prepayment"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Предоплата, перенос и отмена записи
          </h2>
          <p>
            Дата и время сеанса закрепляются после внесения предоплаты. Она полностью входит в
            итоговую стоимость татуировки и учитывается при расчёте после окончания работы.
            Ориентировочную вилку стоимости можно посмотреть на странице{' '}
            <Link to="/prices/" className="editorial-link text-bone hover:text-brass">
              цен по размерам
            </Link>
            .
          </p>
          <p>
            Если ваши планы изменились, пожалуйста, предупредите об этом заранее, не позднее чем за
            48 часов до назначенного времени. В этом случае предоплата сохраняется и переносится на
            новую согласованную дату.
          </p>
          <p>
            При отмене записи в день сеанса, опоздании более чем на 40 минут без предупреждения или
            неявке предоплата не возвращается, так как время в расписании и подготовка эскиза уже
            были зарезервированы под ваш проект.
          </p>
        </section>

        <LaceDivider className="my-8" />

        {/* Contraindications */}
        <section aria-labelledby="terms-health" className="space-y-3">
          <h2
            id="terms-health"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Медицинские противопоказания
          </h2>
          <p>
            Безопасность и здоровое заживление кожи всегда на первом месте. Перед записью убедитесь,
            что у вас нет ограничений к процедуре. Если есть сомнения по поводу аллергии или
            хронических особенностей кожи, лучше обсудить это до сеанса или проконсультироваться с
            врачом.
          </p>
          <ul className="mt-4 space-y-2.5 border-l border-brass/35 pl-5 text-bone/90">
            {CONTRAINDICATIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="pt-2">
            Также рекомендую заранее прочитать памятку по{' '}
            <Link to="/care/" className="editorial-link text-bone hover:text-brass">
              подготовке к сеансу и уходу за тату
            </Link>
            .
          </p>
        </section>

        <LaceDivider className="my-8" />

        {/* Copyright & Sketches */}
        <section aria-labelledby="terms-copyright" className="space-y-3">
          <h2
            id="terms-copyright"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Авторские права и индивидуальные эскизы
          </h2>
          <p>
            Индивидуальные эскизы создаются под конкретного человека с учётом анатомии выбранной
            зоны и не повторяются на других клиентах. Я также не копирую чужие готовые татуировки
            один в один, но мы можем оттолкнуться от референсов по настроению и собрать оригинальную
            композицию.
          </p>
          <p>
            Все авторские права на разработанные эскизы, свободные флеши и фотографии выполненных
            работ принадлежат мастеру. Если вы предпочитаете, чтобы фотография вашей готовой
            татуировки не публиковалась в портфолио и социальных сетях, просто скажите об этом
            перед сеансом.
          </p>
        </section>

        {/* Studio Etiquette */}
        <section aria-labelledby="terms-studio" className="space-y-3">
          <h2
            id="terms-studio"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            Формат визита в студию
          </h2>
          <p>
            Приём проходит в приватной студии в спокойной обстановке один на один. Чтобы сохранить
            стерильность и сосредоточенность во время работы, прошу приходить на сеанс без
            сопровождающих и предупреждать в Telegram, если немного задерживаетесь.
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-sm">
          <Link to="/prices/" className="editorial-link text-bone hover:text-brass">
            Цены на тату в СПб
          </Link>
          <Link to="/care/" className="editorial-link text-bone hover:text-brass">
            Подготовка и уход
          </Link>
          <Link to="/privacy/" className="editorial-link text-bone hover:text-brass">
            Политика конфиденциальности
          </Link>
          <Link to="/#booking" className="editorial-link text-bone hover:text-brass">
            Перейти к записи
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

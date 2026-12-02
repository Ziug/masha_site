import { GothicCorners, LaceDivider } from '../components/EngravedOrnaments';
import { PageShell } from '../components/PageShell';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router';
import { trackGoal } from '../utils/analytics';

export function PrivacyPage() {
  return (
    <PageShell
      title="Политика конфиденциальности"
      subtitle="Порядок обработки персональных данных и использования файлов cookie на сайте mashkettattoo.ru в соответствии с Федеральным законом № 152-ФЗ «О персональных данных»."
      breadcrumbs={[
        { label: 'Главная', to: '/' },
        { label: 'Конфиденциальность' },
      ]}
      showBookingCta={false}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-10 text-sm leading-relaxed text-muted sm:text-base">
        <section aria-labelledby="privacy-general" className="space-y-3">
          <h2
            id="privacy-general"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            1. Общие положения
          </h2>
          <p>
            Настоящая Политика конфиденциальности определяет порядок обращения с техническими и
            персональными данными посетителей сайта mashkettattoo.ru (Санкт-Петербург). Используя
            сайт, вы подтверждаете согласие с условиями данного документа.
          </p>
          <p>
            Оператором сайта выступает частный тату-мастер Маша. Актуальная редакция политики
            действует с 2026 года и размещена в открытом доступе на этой странице.
          </p>
        </section>

        <section
          aria-labelledby="privacy-no-db"
          className="engraved-frame relative space-y-3 bg-bark-espresso/90 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.38)]"
        >
          <GothicCorners className="text-brass/65" />
          <h2
            id="privacy-no-db"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            2. Отсутствие серверного хранения данных и запись на сеанс
          </h2>
          <p>
            Сайт mashkettattoo.ru является информационным портфолио и не использует собственную
            серверную базу данных для сбора, хранения или обработки персональных данных посетителей.
            На сайте нет личных кабинетов, регистрационных анкет и серверных форм отправки заявок.
          </p>
          <p>
            Интерактивный конструктор сообщения в разделе записи работает исключительно локально в
            браузере вашего устройства. Текст, который вы указываете (формат татуировки, примерный
            размер, зона тела, удобные даты и описание идеи), никуда не передаётся с сайта
            автоматически. Вы самостоятельно копируете готовый текст и по собственной инициативе
            отправляете его мастеру через мессенджер Telegram или сообщения в Instagram.
          </p>
        </section>

        <section aria-labelledby="privacy-cookies" className="space-y-3">
          <h2
            id="privacy-cookies"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            3. Файлы cookie и сервис веб-аналитики Яндекс.Метрика
          </h2>
          <p>
            Для понимания посещаемости и улучшения удобства сайта используется сервис веб-аналитики
            Яндекс.Метрика (счётчик № 114832302, предоставляется ООО «ЯНДЕКС»). Сервис применяет
            файлы cookie и собирает обезличенную статистическую информацию о посещениях: тип
            устройства и браузера, источник перехода, просмотренные страницы, время на сайте и
            обезличенные действия с интерфейсом.
          </p>
          <p>
            Эти сведения не позволяют установить вашу личность и используются только для анализа
            работы сайта и развития разделов портфолио. В локальном хранилище браузера также может
            сохраняться техническая отметка о том, что вы закрыли уведомление о файлах cookie.
          </p>
          <p>
            Вы можете в любой момент ограничить или полностью отключить сохранение файлов cookie в
            настройках своего браузера. Сайт продолжит корректно открываться и работать без
            ограничений.
          </p>
        </section>

        <section aria-labelledby="privacy-third-party" className="space-y-3">
          <h2
            id="privacy-third-party"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            4. Переход на сторонние сервисы
          </h2>
          <p>
            Сайт содержит прямые ссылки для связи с мастером в Telegram и Instagram. После перехода
            на эти площадки дальнейшая переписка и обработка данных регулируются правилами и
            политиками конфиденциальности соответствующих сервисов.
          </p>
        </section>

        <section aria-labelledby="privacy-contacts" className="space-y-3">
          <h2
            id="privacy-contacts"
            className="font-display text-2xl font-normal text-bone sm:text-3xl"
          >
            5. Контакты для обращений
          </h2>
          <p>
            По любым вопросам, касающимся настоящей Политики конфиденциальности, порядка обработки
            данных или отзыва согласия в рамках 152-ФЗ, вы можете написать напрямую в Telegram:{' '}
            <a
              href={SITE_CONFIG.socials.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGoal('click_telegram', { source: 'privacy' })}
              className="editorial-link text-bone transition-colors duration-150 hover:text-brass"
            >
              {SITE_CONFIG.socials.telegramHandle}
            </a>
            .
          </p>
          <p className="pt-2 text-xs tracking-[0.06em] text-sage uppercase">
            Редакция от 2026 года
          </p>
        </section>

        <LaceDivider className="my-8" />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <Link to="/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            На главную
          </Link>
          <Link to="/terms/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Правила записи и сеанса
          </Link>
          <Link to="/prices/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            Цены на тату
          </Link>
          <Link to="/about/" className="editorial-link min-h-[44px] text-bone hover:text-brass">
            О мастере
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

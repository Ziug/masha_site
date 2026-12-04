import { useCallback, useState } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import { Booking } from './components/Booking';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MoodInterlude } from './components/MoodInterlude';
import { SelectedWorks } from './components/SelectedWorks';
import { SwimmingFish } from './components/SwimmingFish';
import type { BookingReference, TattooWork } from './data/works';
import { AboutPage } from './pages/AboutPage';
import { CarePage } from './pages/CarePage';
import { ContactsPage } from './pages/ContactsPage';
import { GuidePage } from './pages/GuidePage';
import { GuidesIndexPage } from './pages/GuidesIndexPage';
import { PlacementPage } from './pages/PlacementPage';
import { PricesPage } from './pages/PricesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { StylePage } from './pages/StylePage';
import { TermsPage } from './pages/TermsPage';
import { WorksPage } from './pages/WorksPage';
import { RouterProvider, useNavigate, usePathname } from './router';
import { getRouteByPath } from './routes';
import { trackGoal } from './utils/analytics';

const loadMotionFeatures = () =>
  import('./motionFeatures').then((mod) => mod.domMax);

interface HomePageProps {
  bookingRef: BookingReference | null;
  onClearReference: () => void;
  onBookSimilar: (work: TattooWork) => void;
  onBookFlash: (flashRef: BookingReference) => void;
}

function HomePage({
  bookingRef,
  onClearReference,
  onBookSimilar,
  onBookFlash,
}: HomePageProps) {
  return (
    <>
      <Hero />
      <SelectedWorks onBookSimilar={onBookSimilar} />
      <MoodInterlude onBookFlash={onBookFlash} />
      <Booking reference={bookingRef} onClearReference={onClearReference} />
    </>
  );
}

export function AppRoutes() {
  const pathname = usePathname();
  const navigate = useNavigate();
  const route = getRouteByPath(pathname);
  const isHome = !route || route.id === 'home';
  const [bookingRef, setBookingRef] = useState<BookingReference | null>(null);
  const [fishDocked, setFishDocked] = useState(false);

  const handleClearReference = useCallback(() => {
    setBookingRef(null);
  }, []);

  const handleBookSimilar = useCallback(
    (work: TattooWork) => {
      trackGoal('book_similar_from_lightbox', { work_id: work.id });
      setBookingRef({
        kind: 'work',
        id: work.id,
        title: work.title,
        placement: work.placement,
        approxSize: work.approxSize,
        thumb: work.thumb ?? work.card ?? work.image,
      });
      navigate('/#booking');
    },
    [navigate]
  );

  const handleBookFlash = useCallback(
    (flashRef: BookingReference) => {
      trackGoal('click_flash_book', { flash_id: flashRef.id });
      setBookingRef({
        ...flashRef,
        kind: 'flash',
      });
      navigate('/#booking');
    },
    [navigate]
  );

  let page;
  switch (route?.id) {
    case 'works':
      page = <WorksPage onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-botanika':
      page = <StylePage slug="botanika" onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-ornament':
      page = <StylePage slug="ornament" onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-grafika':
      page = <StylePage slug="grafika" onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-gravyura':
      page = <StylePage slug="gravyura" onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-gotika':
      page = <StylePage slug="gotika" onBookSimilar={handleBookSimilar} />;
      break;
    case 'style-cvety':
      page = <StylePage slug="cvety" onBookSimilar={handleBookSimilar} />;
      break;
    case 'mesta-na-bedre':
      page = <PlacementPage slug="na-bedre" onBookSimilar={handleBookSimilar} />;
      break;
    case 'mesta-na-pleche':
      page = <PlacementPage slug="na-pleche" onBookSimilar={handleBookSimilar} />;
      break;
    case 'mesta-na-ruke':
      page = <PlacementPage slug="na-ruke" onBookSimilar={handleBookSimilar} />;
      break;
    case 'mesta-na-shee':
      page = <PlacementPage slug="na-shee" onBookSimilar={handleBookSimilar} />;
      break;
    case 'guides':
      page = <GuidesIndexPage />;
      break;
    case 'guide-kak-sdelat-tatu':
      page = <GuidePage slug="kak-sdelat-tatu" />;
      break;
    case 'guide-bolno-li-delat-tatu':
      page = <GuidePage slug="bolno-li-delat-tatu" />;
      break;
    case 'guide-zazhivlenie-tatu-po-dnyam':
      page = <GuidePage slug="zazhivlenie-tatu-po-dnyam" />;
      break;
    case 'guide-znachenie-tatu-cvetov':
      page = <GuidePage slug="znachenie-tatu-cvetov" />;
      break;
    case 'guide-skolko-stoit-tatu':
      page = <GuidePage slug="skolko-stoit-tatu" />;
      break;
    case 'prices':
      page = <PricesPage />;
      break;
    case 'care':
      page = <CarePage />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'contacts':
      page = <ContactsPage />;
      break;
    case 'privacy':
      page = <PrivacyPage />;
      break;
    case 'terms':
      page = <TermsPage />;
      break;
    case 'home':
    default:
      page = (
        <HomePage
          bookingRef={bookingRef}
          onClearReference={handleClearReference}
          onBookSimilar={handleBookSimilar}
          onBookFlash={handleBookFlash}
        />
      );
      break;
  }

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        {/* Zero-JS static SVG analog paper/film grain overlay */}
        <div aria-hidden="true" className="analog-grain" />

        <div className="relative min-h-screen overflow-x-clip bg-forest-deep text-bone">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:inline-flex focus:min-h-[44px] focus:items-center focus:border focus:border-brass focus:bg-forest-deep focus:px-4 focus:py-2 focus:text-xs focus:text-bone"
          >
            Перейти к содержанию
          </a>
          <Header fishDocked={isHome ? fishDocked : true} />
          {isHome && <SwimmingFish onDockedChange={setFishDocked} />}
          <main id="main-content">{page}</main>
          <Footer />
          <CookieBanner />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppRoutes />
    </RouterProvider>
  );
}

export default App;

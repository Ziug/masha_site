import { LazyMotion, MotionConfig } from 'motion/react';
import { Booking } from './components/Booking';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MoodInterlude } from './components/MoodInterlude';
import { SelectedWorks } from './components/SelectedWorks';
import { AboutPage } from './pages/AboutPage';
import { CarePage } from './pages/CarePage';
import { PricesPage } from './pages/PricesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { StylePage } from './pages/StylePage';
import { TermsPage } from './pages/TermsPage';
import { WorksPage } from './pages/WorksPage';
import { RouterProvider, usePathname } from './router';
import { getRouteByPath } from './routes';

const loadMotionFeatures = () =>
  import('./motionFeatures').then((mod) => mod.domMax);

function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWorks />
      <MoodInterlude />
      <Booking />
    </>
  );
}

export function AppRoutes() {
  const pathname = usePathname();
  const route = getRouteByPath(pathname);

  let page;
  switch (route?.id) {
    case 'works':
      page = <WorksPage />;
      break;
    case 'style-botanika':
      page = <StylePage slug="botanika" />;
      break;
    case 'style-ornament':
      page = <StylePage slug="ornament" />;
      break;
    case 'style-grafika':
      page = <StylePage slug="grafika" />;
      break;
    case 'style-gravyura':
      page = <StylePage slug="gravyura" />;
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
    case 'privacy':
      page = <PrivacyPage />;
      break;
    case 'terms':
      page = <TermsPage />;
      break;
    case 'home':
    default:
      page = <HomePage />;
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
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:border focus:border-brass focus:bg-forest-deep focus:px-4 focus:py-2 focus:text-xs focus:text-bone"
          >
            Перейти к содержанию
          </a>
          <Header />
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

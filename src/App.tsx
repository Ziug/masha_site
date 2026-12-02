import { LazyMotion, MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWorks } from './components/SelectedWorks';
import { MoodInterlude } from './components/MoodInterlude';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

const loadMotionFeatures = () =>
  import('./motionFeatures').then((mod) => mod.domMax);

export function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        {/* Zero-JS static SVG analog paper/film grain overlay */}
        <div aria-hidden="true" className="analog-grain" />

        <div className="relative min-h-screen bg-forest-deep text-bone">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:border focus:border-brass focus:bg-forest-deep focus:px-4 focus:py-2 focus:text-xs focus:text-bone"
          >
            Перейти к содержанию
          </a>
          <Header />
          <main id="main-content">
            <Hero />
            <SelectedWorks />
            <MoodInterlude />
            <Booking />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;

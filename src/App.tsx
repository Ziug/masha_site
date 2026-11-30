import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWorks } from './components/SelectedWorks';
import { MoodInterlude } from './components/MoodInterlude';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Zero-JS static SVG analog paper/film grain overlay */}
      <div aria-hidden="true" className="analog-grain" />

      <div className="relative min-h-screen bg-forest-deep text-bone">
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
  );
}

export default App;

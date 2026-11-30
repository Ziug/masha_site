import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DICTIONARY, SITE_CONFIG, type Locale } from './config/siteConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWorks } from './components/SelectedWorks';
import { Approach } from './components/Approach';
import { CareFaq } from './components/CareFaq';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem('masha-locale');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch {
      // ignore storage errors
    }
    return SITE_CONFIG.defaultLocale;
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('masha-locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  const t = DICTIONARY[locale];

  return (
    <MotionConfig reducedMotion="user">
      {/* Zero-JS static SVG analog paper/film grain overlay */}
      <div aria-hidden="true" className="analog-grain" />

      <div className="relative min-h-screen bg-forest-deep text-bone">
        <Header locale={locale} onToggleLocale={setLocale} t={t} />
        <main id="main-content">
          <Hero locale={locale} t={t} />
          <SelectedWorks locale={locale} t={t} />
          <Approach t={t} />
          <CareFaq t={t} />
          <Booking locale={locale} t={t} />
        </main>
        <Footer locale={locale} onToggleLocale={setLocale} t={t} />
      </div>
    </MotionConfig>
  );
}

export default App;

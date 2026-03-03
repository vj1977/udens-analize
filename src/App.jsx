import { lazy, Suspense } from 'react';
import { LangProvider } from './i18n/LangContext';
import Navbar from './components/layout/Navbar';
import ScrollProgress from './components/layout/ScrollProgress';
import HeroSection from './components/sections/HeroSection';
import Section01_TotalConsumption from './components/sections/Section01_TotalConsumption';
import Section02_Variations from './components/sections/Section02_Variations';

// Lazy-load sections below the fold for performance
const Section03_WaterLoss = lazy(() => import('./components/sections/Section03_WaterLoss'));
const Section03b_LossLevels = lazy(() => import('./components/sections/Section03b_LossLevels'));
const Section04_Correlation = lazy(() => import('./components/sections/Section04_Correlation'));
const Section05_ApartmentConsumption = lazy(() => import('./components/sections/Section05_ApartmentConsumption'));
const Section06_Tariffs = lazy(() => import('./components/sections/Section06_Tariffs'));
const Section07_Causes = lazy(() => import('./components/sections/Section07_Causes'));
const Section08_Comparison = lazy(() => import('./components/sections/Section08_Comparison'));
const Section09_Payback = lazy(() => import('./components/sections/Section09_Payback'));
const Section10_Conclusion = lazy(() => import('./components/sections/Section10_Conclusion'));

function LazyFallback() {
  return <div className="min-h-screen" />;
}

export default function App() {
  return (
    <LangProvider>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <ScrollProgress />
        <Navbar />
        <HeroSection />
        <Section01_TotalConsumption />
        <Section02_Variations />
        <Suspense fallback={<LazyFallback />}>
          <Section03_WaterLoss />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section03b_LossLevels />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section04_Correlation />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section05_ApartmentConsumption />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section06_Tariffs />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section07_Causes />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section08_Comparison />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section09_Payback />
        </Suspense>
        <Suspense fallback={<LazyFallback />}>
          <Section10_Conclusion />
        </Suspense>
        <footer className="py-6 text-center font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          &copy; VAD 2026
        </footer>
      </div>
    </LangProvider>
  );
}

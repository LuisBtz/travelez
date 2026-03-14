'use client';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Bridge from './components/Bridge';
import Ticker from './components/Ticker';
import StatsBar from './components/StatsBar';
import PainSection from './components/PainSection';
import TestimonialsSection from './components/TestimonialsSection';
import CovenSection from './components/CovenSection';
import EcosystemSection from './components/EcosystemSection';
import StepsSection from './components/StepsSection';
import MacySection from './components/MacySection';
import OfferSection from './components/OfferSection';
import PriceSection from './components/PriceSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import FloatingCta from './components/FloatingCta';

export default function Home() {
  return (
    <div className="page">
      <FloatingCta />
      <Header />
      <main>
        <HeroSection />
        <Bridge />
        <Ticker />
        <StatsBar />
        <PainSection />
        <TestimonialsSection />
        <CovenSection />
        <EcosystemSection />
        <StepsSection />
        <MacySection />
        <OfferSection />
        <PriceSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

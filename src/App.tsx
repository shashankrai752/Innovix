import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExplodedStack } from './components/ExplodedStack';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ImpactSection } from './components/ImpactSection';
import { PricingSection } from './components/PricingSection';
import { FaqAndCta } from './components/FaqAndCta';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06070B] text-slate-100 overflow-x-clip">
        <Navbar />
        <main>
          <HeroSection />
          <ExplodedStack />
          <CapabilitiesBento />
          <ImpactSection />
          <PricingSection />
          <FaqAndCta />
        </main>
      </div>
    </MotionConfig>
  );
}

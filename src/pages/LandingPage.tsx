import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import HowItWorks from '../components/sections/HowItWorks';
import DataSources from '../components/sections/DataSources';
import PrivacySection from '../components/sections/PrivacySection';
import BetaSection from '../components/sections/BetaSection';
import { motion, useScroll, useSpring } from 'motion/react';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-green-500 origin-left z-[60]"
        style={{ scaleX }}
      />
      <Hero />
      <About />
      <HowItWorks />
      <DataSources />
      <PrivacySection />
      <BetaSection />
    </div>
  );
}

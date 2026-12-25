import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LandingIntro } from './components/LandingIntro';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { EventsSection } from './components/EventsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PrivacyConsent } from './components/PrivacyConsent';
import { ScrollRule } from './components/CarbonMotion';

export function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
        <LandingIntro onRevealStart={handleRevealStart} />
        <ScrollRule />
        <Header />
        <main>
          <Hero ready={heroReady} />
          <AboutSection />
          <EventsSection />
          <LeadershipSection />
          <GetInvolvedSection />
          <FaqSection />
        </main>
        <Footer onOpenPrivacy={() => setPolicyOpen(true)} />
        <PrivacyConsent
          ready={heroReady}
          policyOpen={policyOpen}
          onOpenPolicy={() => setPolicyOpen(true)}
          onClosePolicy={() => setPolicyOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

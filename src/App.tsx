import { useCallback, useEffect, useState } from 'react';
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
import { PrivacyPage } from './pages/PrivacyPage';
import { SpeakersPage } from './pages/SpeakersPage';
import { SpeakerTermsPage } from './pages/SpeakerTermsPage';
import { VenueTermsPage } from './pages/VenueTermsPage';
import { VolunteerTermsPage } from './pages/VolunteerTermsPage';
import type { ConsentChoice } from './lib/analytics';

export type ActivePage =
  | 'home'
  | 'privacy'
  | 'speakers'
  | 'speaker-terms'
  | 'venue-terms'
  | 'volunteer-terms';

function parseRoute(): ActivePage {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/privacy' || hash === '#privacy') return 'privacy';
  if (hash === '#/speaker-terms' || hash === '#speaker-terms') return 'speaker-terms';
  if (hash === '#/venue-terms' || hash === '#venue-terms') return 'venue-terms';
  if (hash === '#/volunteer-terms' || hash === '#volunteer-terms') return 'volunteer-terms';
  if (hash === '#/speakers' || hash === '#speakers') return 'speakers';
  return 'home';
}

export function App() {
  const [page, setPage] = useState<ActivePage>(() => parseRoute());
  const [heroReady, setHeroReady] = useState<boolean>(() => parseRoute() !== 'home');
  const [consentVersion, setConsentVersion] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRoute();
      setPage(next);
      if (next !== 'home') {
        setHeroReady(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((target: ActivePage, sectionHash?: string) => {
    if (target === 'privacy') {
      window.location.hash = '#/privacy';
      setPage('privacy');
      setHeroReady(true);
      return;
    }
    if (target === 'speakers') {
      window.location.hash = '#/speakers';
      setPage('speakers');
      setHeroReady(true);
      return;
    }
    if (target === 'speaker-terms') {
      window.location.hash = '#/speaker-terms';
      setPage('speaker-terms');
      setHeroReady(true);
      return;
    }
    if (target === 'venue-terms') {
      window.location.hash = '#/venue-terms';
      setPage('venue-terms');
      setHeroReady(true);
      return;
    }
    if (target === 'volunteer-terms') {
      window.location.hash = '#/volunteer-terms';
      setPage('volunteer-terms');
      setHeroReady(true);
      return;
    }

    setPage('home');
    setHeroReady(true);
    if (sectionHash) {
      window.location.hash = sectionHash;
      window.requestAnimationFrame(() => {
        const el = document.querySelector(sectionHash);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.location.hash = '#top';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleConsentChange = useCallback((_choice: ConsentChoice) => {
    setConsentVersion((v) => v + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
        {page === 'home' && !heroReady && <LandingIntro onRevealStart={handleRevealStart} />}
        <ScrollRule />
        <Header
          activePage={page}
          onNavigatePage={navigateTo}
        />
        <main>
          {page === 'privacy' ? (
            <PrivacyPage
              onBackHome={() => navigateTo('home')}
              onNavigateSpeakers={() => navigateTo('speakers')}
              onNavigateSpeakerTerms={() => navigateTo('speaker-terms')}
              onConsentChange={handleConsentChange}
            />
          ) : page === 'speaker-terms' ? (
            <SpeakerTermsPage
              onBackHome={() => navigateTo('home')}
              onNavigateSpeakers={() => navigateTo('speakers')}
              onNavigatePrivacy={() => navigateTo('privacy')}
            />
          ) : page === 'venue-terms' ? (
            <VenueTermsPage
              onBackHome={() => navigateTo('home')}
              onNavigatePrivacy={() => navigateTo('privacy')}
            />
          ) : page === 'volunteer-terms' ? (
            <VolunteerTermsPage
              onBackHome={() => navigateTo('home')}
              onNavigatePrivacy={() => navigateTo('privacy')}
            />
          ) : page === 'speakers' ? (
            <SpeakersPage
              onBackHome={() => navigateTo('home')}
              onNavigatePrivacy={() => navigateTo('privacy')}
              onNavigateSpeakerTerms={() => navigateTo('speaker-terms')}
            />
          ) : (
            <>
              <Hero ready={heroReady} />
              <AboutSection />
              <EventsSection />
              <LeadershipSection />
              <GetInvolvedSection onOpenSpeakersPage={() => navigateTo('speakers')} />
              <FaqSection />
            </>
          )}
        </main>
        <Footer
          onOpenPrivacy={() => navigateTo('privacy')}
          onOpenSpeakerTerms={() => navigateTo('speaker-terms')}
          onOpenVenueTerms={() => navigateTo('venue-terms')}
          onOpenVolunteerTerms={() => navigateTo('volunteer-terms')}
        />
        <PrivacyConsent
          key={consentVersion}
          ready={heroReady}
          onOpenPolicyPage={() => navigateTo('privacy')}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

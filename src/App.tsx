/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CinematicIntro } from './components/CinematicIntro';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FounderSection } from './components/FounderSection';
import { BrandStorySection } from './components/BrandStorySection';
import { BrandIdentitySection } from './components/BrandIdentitySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CampaignFlyersSection } from './components/CampaignFlyersSection';
import { TrustSection } from './components/TrustSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServiceLevelsSection } from './components/ServiceLevelsSection';
import { USACampaignSection } from './components/USACampaignSection';
import { FinalConversionSection } from './components/FinalConversionSection';
import { Footer } from './components/Footer';
import { CampaignModal } from './components/CampaignModal';
import { LegalModal, type LegalDocumentType } from './components/LegalModal';

const INTRO_SESSION_KEY = 'source_and_stock_intro_seen';

function hasSeenIntroThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [introComplete, setIntroComplete] = useState<boolean>(() =>
    hasSeenIntroThisSession()
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentType>(null);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setIntroComplete(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-warm-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-evergreen focus:text-white focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to main content
        </a>

        {!introComplete && <CinematicIntro onComplete={handleIntroComplete} />}

        <Header />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <CampaignFlyersSection />
          <FounderSection />
          <BrandStorySection />
          <BrandIdentitySection />
          <HowItWorksSection />
          <TrustSection />
          <TestimonialsSection />
          <ServiceLevelsSection />
          <USACampaignSection />
          <FinalConversionSection />
        </main>

        <Footer onOpenLegal={setActiveLegalDoc} />

        <CampaignModal enabled={introComplete} />

        <LegalModal
          documentType={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}

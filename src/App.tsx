import { useState, useEffect } from 'react';
import NavBar from './sections/NavBar';
import HeroSection from './sections/HeroSection';
import ComparisonSection from './sections/ComparisonSection';
import PricingSection from './sections/PricingSection';
import AgentsSection from './sections/AgentsSection';
import PlatformSection from './sections/PlatformSection';
import InstallSection from './sections/InstallSection';
import CTASection from './sections/CTASection';
import FooterSection from './sections/FooterSection';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';

function getPage(): 'landing' | 'terms' | 'privacy' {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'terms' || hash === 'tos') return 'terms';
  if (hash === 'privacy') return 'privacy';
  return 'landing';
}

function LandingPage() {
  return (
    <>
      <a
        href="#hero"
        style={{
          position: 'absolute',
          top: -100,
          left: 8,
          zIndex: 1000,
          padding: '8px 16px',
          background: 'var(--bg-navy)',
          color: 'var(--text-on-dark)',
          borderRadius: 'var(--radius-button)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          textDecoration: 'none',
          transition: 'top 0.15s ease',
        }}
        onFocus={(e) => { e.currentTarget.style.top = '8px'; }}
        onBlur={(e) => { e.currentTarget.style.top = '-100px'; }}
      >
        Skip to content
      </a>
      <NavBar />
      <main>
        <HeroSection />
        <ComparisonSection />
        <AgentsSection />
        <InstallSection />
        <PlatformSection />
        <PricingSection />
        <CTASection />
        <FooterSection />
      </main>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const onHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (page === 'terms') return <TermsOfService />;
  if (page === 'privacy') return <PrivacyPolicy />;
  return <LandingPage />;
}

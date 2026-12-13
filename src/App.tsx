import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { GiftRegistry } from './components/GiftRegistry';
import { GuestWishes } from './components/GuestWishes';
import { HeroSection } from './components/HeroSection';
import { InvitationCard } from './components/InvitationCard';
import { FloatingUtilities } from './components/LanguageSwitcher';
import { LoveStoryTimeline } from './components/LoveStoryTimeline';
import { Navbar } from './components/Navbar';
import { RSVPForm } from './components/RSVPForm';
import { VenueSection } from './components/VenueSection';
import { WeddingEvents } from './components/WeddingEvents';
import { FirebaseProvider } from './context/FirebaseContext';
import { LanguageProvider } from './context/LanguageContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function HomePage({ quotaExceeded }: { quotaExceeded: boolean }) {
  const scrollToInvitation = () => {
    const el = document.getElementById('invitation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection onExplore={scrollToInvitation} />
      <InvitationCard />
      <LoveStoryTimeline />
      <WeddingEvents />
      <Gallery />
      <RSVPForm />
      <GuestWishes />
      <GiftRegistry />
      <VenueSection quotaExceeded={quotaExceeded} />
    </>
  );
}

function AppShell() {
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221814]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage quotaExceeded={gmpQuotaExceeded} />} />
          <Route path="/invitation" element={<InvitationCard />} />
          <Route path="/story" element={<LoveStoryTimeline />} />
          <Route path="/events" element={<WeddingEvents />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rsvp" element={<RSVPForm />} />
          <Route path="/wishes" element={<GuestWishes />} />
          <Route path="/gifts" element={<GiftRegistry />} />
          <Route path="/venue" element={<VenueSection quotaExceeded={gmpQuotaExceeded} />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingUtilities />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <FirebaseProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppShell />
          </BrowserRouter>
        </FirebaseProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

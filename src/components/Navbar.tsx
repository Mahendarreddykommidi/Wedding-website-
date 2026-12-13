import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t, language } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/story', label: t('nav.ourStory') },
    { to: '/events', label: t('nav.events') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/rsvp', label: t('nav.rsvp') },
  ];

  const secondaryItems = [
    { to: '/invitation', label: t('nav.invitation') },
    { to: '/wishes', label: t('nav.wishes') },
    { to: '/gifts', label: t('nav.gifts') },
    { to: '/venue', label: t('nav.venue') },
    { to: '/admin', label: t('nav.admin') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#B68A2D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`text-lg md:text-xl font-semibold tracking-tight text-[#6B1D2F] whitespace-nowrap shrink-0 ${
            language === 'en' ? 'font-display-en text-2xl' : 'font-telugu'
          }`}
        >
          {t('brand.title')}
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive(item.to)
                  ? 'text-[#6B1D2F] border-[#6B1D2F]'
                  : 'text-[#61524B] border-transparent hover:text-[#6B1D2F] hover:border-[#B68A2D]/50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher compact />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg border border-[#B68A2D]/35 text-[#6B1D2F] hover:bg-[#F3ECE1] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B68A2D]/20 bg-[#FAF7F2] px-4 py-4 space-y-4">
          <div className="sm:hidden pb-2">
            <LanguageSwitcher />
          </div>
          <nav className="grid grid-cols-1 gap-1.5" aria-label="Mobile navigation">
            {[...navItems, ...secondaryItems].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? 'bg-[#6B1D2F] text-white'
                    : 'text-[#221814] hover:bg-[#F3ECE1]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { TempleDivider } from './CulturalMotifs';

export function Footer() {
  const { language, t } = useLanguage();

  const footerLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/invitation', label: t('nav.invitation') },
    { to: '/story', label: t('nav.ourStory') },
    { to: '/events', label: t('nav.events') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/rsvp', label: t('nav.rsvp') },
    { to: '/wishes', label: t('nav.wishes') },
    { to: '/gifts', label: t('nav.gifts') },
    { to: '/venue', label: t('nav.venue') },
    { to: '/admin', label: t('footer.adminLink') },
  ];

  return (
    <footer className="bg-[#221814] text-[#FAF7F2] py-12 border-t border-[#B68A2D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div>
          <p
            className={`text-2xl sm:text-3xl font-semibold text-[#DFC27D] ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('brand.title')}
          </p>
          <TempleDivider />
          <p className="text-sm text-[#F3ECE1]/90">{t('footer.tagline')}</p>
          <p className="mt-1 text-xs text-[#F3ECE1]/70">{t('footer.datePlace')}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F3ECE1]/80"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="hover:text-[#DFC27D] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-[#F3ECE1]/60 pt-4 border-t border-white/10">
          {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}

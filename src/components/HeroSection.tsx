import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Calendar, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { WEDDING_IMAGES } from '../data/weddingData';
import { CountdownTimer } from './CountdownTimer';
import { MangoLeafToran } from './CulturalMotifs';

export function HeroSection({ onExplore }: { onExplore?: () => void }) {
  const { language, t } = useLanguage();

  const petals = [
    { left: '8%', delay: 0, duration: 9 },
    { left: '24%', delay: 2.2, duration: 11 },
    { left: '72%', delay: 1.1, duration: 10 },
    { left: '88%', delay: 3.4, duration: 12 },
  ];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#221814]">
      {/* Full-bleed romantic South Indian couple photography */}
      <img
        src={WEDDING_IMAGES.heroCouple}
        alt={`${t('hero.brideName')} & ${t('hero.groomName')}`}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim for 4.5:1+ WCAG legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#1A0D0E]/75 via-[#1A0D0E]/45 to-[#1A0D0E]/92"
        aria-hidden="true"
      />

      {/* Subtle Mango Leaf Toran framing at top */}
      <div className="relative z-10">
        <MangoLeafToran />
      </div>

      {/* Gentle animated floral petal fall (decorative, aria-hidden) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {petals.map((petal, idx) => (
          <motion.span
            key={idx}
            initial={{ y: -24, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0vh', '85vh'],
              opacity: [0, 0.75, 0],
              rotate: [0, 140],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: petal.left }}
            className="absolute top-10 w-3 h-3 rounded-tl-full rounded-br-full bg-[#DFC27D]/70"
          />
        ))}
      </div>

      {/* Center Hero Focal Stack */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wider text-[#DFC27D]">
            {t('hero.kicker')}
          </p>

          <h1
            className={`text-white font-semibold text-balance leading-tight ${
              language === 'en'
                ? 'font-display-en text-4xl sm:text-6xl lg:text-[64px]'
                : 'font-telugu text-3xl sm:text-5xl lg:text-[54px]'
            }`}
          >
            {t('hero.headline')}
          </h1>

          {/* Couple Names & Date Clean Typographic Lockup */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-white">
            <span
              className={`${
                language === 'en' ? 'font-display-en text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl font-semibold'
              } text-[#FAF7F2]`}
            >
              {t('hero.brideName')}
            </span>
            <span className="text-[#DFC27D] text-2xl font-display-en" aria-hidden="true">
              &amp;
            </span>
            <span
              className={`${
                language === 'en' ? 'font-display-en text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl font-semibold'
              } text-[#FAF7F2]`}
            >
              {t('hero.groomName')}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-[#F3ECE1]/90">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#DFC27D]" aria-hidden="true" />
              <span>{t('hero.weddingDate')}</span>
            </span>
            <span aria-hidden="true" className="text-[#DFC27D]">
              ·
            </span>
            <span>{t('hero.muhurtham')}</span>
          </div>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#FAF7F2]/90 leading-relaxed">
            {t('hero.invitationMessage')}
          </p>

          <div className="pt-2">
            <CountdownTimer variant="hero" />
          </div>

          {/* Primary + Secondary CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {onExplore ? (
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm sm:text-base font-medium border border-[#DFC27D]/50 shadow-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t('hero.exploreButton')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm sm:text-base font-medium border border-[#DFC27D]/50 shadow-lg transition-colors whitespace-nowrap"
              >
                <span>{t('hero.exploreButton')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              to="/rsvp"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAF7F2]/95 hover:bg-white text-[#6B1D2F] text-sm sm:text-base font-semibold shadow-lg transition-colors whitespace-nowrap"
            >
              <Heart className="w-4 h-4 text-[#B68A2D]" aria-hidden="true" />
              <span>{t('hero.rsvpButton')}</span>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 h-6" aria-hidden="true" />
    </section>
  );
}

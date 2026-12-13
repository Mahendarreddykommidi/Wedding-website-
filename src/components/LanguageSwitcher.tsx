import React, { useEffect, useState } from 'react';
import { ArrowUp, Check, Globe, Link2, Music, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { weddingAudio } from '../utils/weddingAudio';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2] p-0.5 ${
        compact ? 'text-xs' : 'text-xs md:text-sm'
      }`}
      role="group"
      aria-label={t('language.switchLabel')}
    >
      <button
        type="button"
        onClick={() => setLanguage('te')}
        aria-pressed={language === 'te'}
        className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
          language === 'te'
            ? 'bg-[#6B1D2F] text-white shadow-xs'
            : 'text-[#61524B] hover:text-[#221814]'
        }`}
      >
        తెలుగు 🇮🇳
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
          language === 'en'
            ? 'bg-[#6B1D2F] text-white shadow-xs'
            : 'text-[#61524B] hover:text-[#221814]'
        }`}
      >
        English 🇬🇧
      </button>
    </div>
  );
}

export function FloatingUtilities() {
  const { language, toggleLanguage, t } = useLanguage();
  const [musicOn, setMusicOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    if (musicOn) {
      weddingAudio.stop();
      setMusicOn(false);
    } else {
      const started = weddingAudio.start();
      setMusicOn(started);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={t('language.switchLabel')}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#B68A2D]/45 text-xs font-semibold text-[#6B1D2F] shadow-md hover:bg-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
      >
        <Globe className="w-3.5 h-3.5 text-[#B68A2D]" aria-hidden="true" />
        <span>{language === 'te' ? 'English 🇬🇧' : 'తెలుగు 🇮🇳'}</span>
      </button>

      <button
        type="button"
        onClick={handleToggleMusic}
        aria-label={musicOn ? t('utilities.musicPause') : t('utilities.musicPlay')}
        title={musicOn ? t('utilities.musicPause') : t('utilities.musicPlay')}
        className={`p-2.5 rounded-full border shadow-md transition-colors cursor-pointer ${
          musicOn
            ? 'bg-[#6B1D2F] text-white border-[#6B1D2F]'
            : 'bg-white/95 backdrop-blur-md text-[#6B1D2F] border-[#B68A2D]/45 hover:bg-[#FAF7F2]'
        }`}
      >
        {musicOn ? (
          <Music className="w-4 h-4" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-label={copied ? t('utilities.copied') : t('utilities.copyLink')}
        title={copied ? t('utilities.copied') : t('utilities.copyLink')}
        className="hidden sm:inline-flex p-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#B68A2D]/45 text-[#6B1D2F] shadow-md hover:bg-[#FAF7F2] transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-[#1C4532]" aria-hidden="true" />
        ) : (
          <Link2 className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t('utilities.backToTop')}
          title={t('utilities.backToTop')}
          className="p-2.5 rounded-full bg-[#6B1D2F] text-white border border-[#B68A2D]/40 shadow-md hover:bg-[#4E1220] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

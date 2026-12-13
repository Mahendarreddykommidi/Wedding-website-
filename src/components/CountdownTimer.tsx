import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  calculateCountdown,
  formatNumber,
  padTwoDigits,
  WEDDING_MUHURTHAM_ISO,
} from '../utils/weddingLogic';

export function CountdownTimer({ variant = 'hero' }: { variant?: 'hero' | 'light' }) {
  const { language, t } = useLanguage();
  const [parts, setParts] = useState(() => calculateCountdown(WEDDING_MUHURTHAM_ISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setParts(calculateCountdown(WEDDING_MUHURTHAM_ISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (parts.isPast) {
    return (
      <p
        className={`text-base md:text-lg font-medium ${
          variant === 'hero' ? 'text-[#DFC27D]' : 'text-[#6B1D2F]'
        }`}
      >
        {t('countdown.celebrating')}
      </p>
    );
  }

  const units = [
    { key: 'days', value: parts.days, label: t('countdown.days') },
    { key: 'hours', value: parts.hours, label: t('countdown.hours') },
    { key: 'minutes', value: parts.minutes, label: t('countdown.minutes') },
    { key: 'seconds', value: parts.seconds, label: t('countdown.seconds') },
  ];

  const formatDigits = (num: number) =>
    language === 'te' ? formatNumber(num, 'te').padStart(2, '0') : padTwoDigits(num);

  return (
    <div className="w-full">
      <p
        className={`text-xs md:text-sm tracking-wide mb-3 ${
          variant === 'hero' ? 'text-[#F3ECE1]/90' : 'text-[#61524B]'
        }`}
      >
        {t('countdown.eyebrow')}
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
        {units.map((unit) => (
          <div
            key={unit.key}
            className={`rounded-xl px-2 py-3 text-center border ${
              variant === 'hero'
                ? 'bg-[#221814]/55 backdrop-blur-sm border-[#DFC27D]/40 text-white'
                : 'bg-white border-[#B68A2D]/30 text-[#221814]'
            }`}
          >
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums leading-none">
              {formatDigits(unit.value)}
            </div>
            <div
              className={`mt-1.5 text-[11px] sm:text-xs font-medium ${
                variant === 'hero' ? 'text-[#DFC27D]' : 'text-[#61524B]'
              }`}
            >
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

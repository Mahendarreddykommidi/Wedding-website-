import React, { useState } from 'react';
import { Building2, Check, Copy, Gift, Home, Plane } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TempleDivider, UpiQrIllustration } from './CulturalMotifs';

export function GiftRegistry() {
  const { language, t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<'bank' | 'upi' | null>(null);
  const [pledgedCard, setPledgedCard] = useState<string | null>(null);

  const handleCopy = async (key: 'bank' | 'upi', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const giftCategories = [
    {
      key: 'honeymoon',
      icon: Plane,
    },
    {
      key: 'homeEssentials',
      icon: Home,
    },
    {
      key: 'giftCards',
      icon: Gift,
    },
  ];

  const bankSummary = `${t('gifts.bankTransfer.accountName')} | ${t('gifts.bankTransfer.bankName')} | ${t('gifts.bankTransfer.accountNumber')} | ${t('gifts.bankTransfer.ifsc')}`;

  return (
    <section id="gifts" className="py-16 md:py-24 bg-[#F3ECE1]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('gifts.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('gifts.sectionSubtitle')}
          </p>
        </div>

        {/* 3 Gift Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {giftCategories.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="bg-white rounded-2xl border border-[#B68A2D]/30 p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#B68A2D]/30 flex items-center justify-center text-[#6B1D2F]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className={`text-xl font-semibold text-[#6B1D2F] ${
                    language === 'en' ? 'font-display-en text-2xl' : 'font-telugu'
                  }`}
                >
                  {t(`gifts.${key}.title`)}
                </h3>
                <p className="text-sm text-[#61524B] leading-relaxed">
                  {t(`gifts.${key}.description`)}
                </p>
                <p className="text-xs font-medium text-[#1C4532] tabular-nums">
                  {t(`gifts.${key}.suggested`)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPledgedCard(key)}
                className="w-full px-4 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#6B1D2F] text-[#6B1D2F] hover:text-white border border-[#B68A2D]/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                {t(`gifts.${key}.action`)}
              </button>
            </div>
          ))}
        </div>

        {pledgedCard && (
          <div
            role="status"
            className="mb-8 p-4 rounded-xl bg-[#E9F5EE] border border-[#1C4532]/25 text-center text-sm text-[#1C4532] font-medium"
          >
            {t('gifts.pledgeSuccess')}
          </div>
        )}

        {/* Bank Transfer & UPI Payment QR Code */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-[#B68A2D]/30 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#6B1D2F]">
                <Building2 className="w-5 h-5 text-[#B68A2D]" aria-hidden="true" />
                <h3
                  className={`text-xl font-semibold ${
                    language === 'en' ? 'font-display-en text-2xl' : 'font-telugu'
                  }`}
                >
                  {t('gifts.bankTransfer.title')}
                </h3>
              </div>
              <div className="space-y-2 text-sm text-[#221814] pt-2">
                <p>{t('gifts.bankTransfer.accountName')}</p>
                <p>{t('gifts.bankTransfer.bankName')}</p>
                <p className="font-mono tabular-nums text-xs sm:text-sm">
                  {t('gifts.bankTransfer.accountNumber')}
                </p>
                <p className="font-mono tabular-nums text-xs sm:text-sm">
                  {t('gifts.bankTransfer.ifsc')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('bank', bankSummary)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {copiedKey === 'bank' ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {copiedKey === 'bank' ? t('gifts.bankTransfer.copied') : t('gifts.bankTransfer.copyButton')}
              </span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#B68A2D]/30 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
            <UpiQrIllustration />
            <div className="space-y-3 text-center sm:text-left flex-1">
              <h3
                className={`text-xl font-semibold text-[#6B1D2F] ${
                  language === 'en' ? 'font-display-en text-2xl' : 'font-telugu'
                }`}
              >
                {t('gifts.upi.title')}
              </h3>
              <p className="text-xs sm:text-sm text-[#61524B] leading-relaxed">
                {t('gifts.upi.scanNote')}
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#221814] bg-[#FAF7F2] px-3 py-2 rounded-lg border border-[#B68A2D]/25 break-all">
                {t('gifts.upi.upiId')}
              </p>
              <button
                type="button"
                onClick={() => handleCopy('upi', t('gifts.upi.upiId'))}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C4532] hover:bg-[#143325] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {copiedKey === 'upi' ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copiedKey === 'upi' ? t('gifts.upi.copied') : t('gifts.upi.copyUpi')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

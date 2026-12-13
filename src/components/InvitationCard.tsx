import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { downloadWeddingInvitationPdf } from '../utils/pdfInvitation';
import { GaneshaEmblem, TempleDivider } from './CulturalMotifs';

export function InvitationCard() {
  const { language, t } = useLanguage();
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownloadPdf = () => {
    setDownloading(true);
    try {
      downloadWeddingInvitationPdf(language);
    } finally {
      window.setTimeout(() => setDownloading(false), 600);
    }
  };

  const handleShareWhatsapp = () => {
    const text =
      language === 'te'
        ? `నమస్కారం! ${t('hero.brideName')} మరియు ${t('hero.groomName')} ల శుభ వివాహ ఆహ్వానం (ఫిబ్రవరి 14, 2027 · హైదరాబాద్). వివరాల కోసం: ${window.location.href}`
        : `Warm greetings! You are cordially invited to celebrate the wedding of ${t('hero.brideName')} & ${t('hero.groomName')} on February 14, 2027 in Hyderabad. View invitation: ${window.location.href}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="invitation" className="py-16 md:py-24 bg-[#F3ECE1]/65">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('invitation.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('invitation.sectionSubtitle')}
          </p>
        </div>

        {/* Traditional Luxury Digital Telugu Patrika Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#FFFDF8] temple-frame rounded-2xl p-6 sm:p-10 md:p-14 text-center"
        >
          {/* Decorative inner hairline border */}
          <div
            className="pointer-events-none absolute inset-3 sm:inset-5 rounded-xl border border-[#B68A2D]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-6">
            <GaneshaEmblem />

            <p className="text-xs sm:text-sm font-medium text-[#B68A2D] tracking-wide">
              {t('invitation.mantra')}
            </p>

            <h3
              className={`text-2xl sm:text-3xl font-semibold text-[#6B1D2F] ${
                language === 'en' ? 'font-display-en' : 'font-telugu'
              }`}
            >
              {t('invitation.cardHeading')}
            </h3>

            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#221814] leading-relaxed">
              {t('invitation.familiesLead')}
            </p>

            {/* Bride & Groom Union Block */}
            <div className="py-6 border-y border-[#B68A2D]/25 grid grid-cols-1 md:grid-cols-3 items-center gap-6">
              <div>
                <p
                  className={`text-2xl sm:text-3xl font-semibold text-[#6B1D2F] ${
                    language === 'en' ? 'font-display-en' : 'font-telugu'
                  }`}
                >
                  {t('invitation.brideFullName')}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#61524B]">
                  {t('invitation.brideParents')}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <span className="text-sm font-medium text-[#B68A2D] px-3 py-1">
                  {t('invitation.weds')}
                </span>
              </div>

              <div>
                <p
                  className={`text-2xl sm:text-3xl font-semibold text-[#6B1D2F] ${
                    language === 'en' ? 'font-display-en' : 'font-telugu'
                  }`}
                >
                  {t('invitation.groomFullName')}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#61524B]">
                  {t('invitation.groomParents')}
                </p>
              </div>
            </div>

            {/* Auspicious Time & Venue Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-2">
              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#B68A2D]/20">
                <p className="text-xs font-semibold text-[#B68A2D] mb-1">
                  {t('invitation.dateTitle')}
                </p>
                <p className="text-sm font-medium text-[#221814] leading-relaxed">
                  {t('invitation.dateValue')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#B68A2D]/20">
                <p className="text-xs font-semibold text-[#B68A2D] mb-1">
                  {t('invitation.muhurthamTitle')}
                </p>
                <p className="text-sm font-medium text-[#221814] leading-relaxed">
                  {t('invitation.muhurthamValue')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#B68A2D]/20">
                <p className="text-xs font-semibold text-[#B68A2D] mb-1">
                  {t('invitation.venueTitle')}
                </p>
                <p className="text-sm font-medium text-[#221814] leading-relaxed">
                  {t('invitation.venueValue')}
                </p>
              </div>
            </div>

            <p className="text-sm italic text-[#61524B] max-w-xl mx-auto pt-2">
              {t('invitation.closingMessage')}
            </p>

            {/* Interactive Actions: Download PDF, WhatsApp Share, Copy Link */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{downloading ? t('invitation.downloadingPdf') : t('invitation.downloadPdf')}</span>
              </button>

              <button
                type="button"
                onClick={handleShareWhatsapp}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C4532] hover:bg-[#143325] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>{t('invitation.shareWhatsapp')}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3ECE1] text-[#6B1D2F] border border-[#B68A2D]/40 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#1C4532]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? t('invitation.linkCopied') : t('invitation.copyLink')}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

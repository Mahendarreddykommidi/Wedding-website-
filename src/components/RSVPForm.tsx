import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import {
  formatNumber,
  validateRsvpInput,
  type RsvpInput,
  type RsvpValidationErrorKey,
} from '../utils/weddingLogic';
import { TempleDivider } from './CulturalMotifs';

const INITIAL_FORM: RsvpInput = {
  fullName: '',
  email: '',
  phone: '',
  guestsCount: 2,
  attendance: 'yes',
  dietaryPreference: 'vegetarian',
  message: '',
};

export function RSVPForm() {
  const { language, t } = useLanguage();
  const [form, setForm] = useState<RsvpInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<'fullName' | 'email' | 'phone' | 'guestsCount', RsvpValidationErrorKey>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedAttendance, setSubmittedAttendance] = useState<'yes' | 'no' | null>(null);

  const dietaryKeys = ['vegetarian', 'vegan', 'jain', 'glutenFree', 'noPreference'] as const;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateRsvpInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const id = `rsvp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const path = `rsvps/${id}`;

    try {
      await setDoc(doc(db, 'rsvps', id), {
        fullName: form.fullName.trim().slice(0, 100),
        email: form.email.trim().slice(0, 150),
        phone: form.phone.trim().slice(0, 24),
        guestsCount: Number(form.guestsCount),
        attendance: form.attendance,
        dietaryPreference: form.dietaryPreference.slice(0, 80),
        message: form.message.trim().slice(0, 600),
        language,
        createdAt: serverTimestamp(),
      });
      setSubmittedAttendance(form.attendance);
      setForm(INITIAL_FORM);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        setSubmitError(t('rsvp.errors.submitFailed'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="py-16 md:py-24 bg-[#F3ECE1]/65">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('rsvp.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-xl mx-auto">
            {t('rsvp.sectionSubtitle')}
          </p>
        </div>

        <div className="bg-white temple-frame rounded-2xl p-6 sm:p-10">
          {submittedAttendance ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1C4532] mx-auto" aria-hidden="true" />
              <h3
                className={`text-2xl font-semibold text-[#6B1D2F] ${
                  language === 'en' ? 'font-display-en' : 'font-telugu'
                }`}
              >
                {t('rsvp.successTitle')}
              </h3>
              <p className="text-sm sm:text-base text-[#61524B] max-w-md mx-auto">
                {submittedAttendance === 'yes' ? t('rsvp.successYes') : t('rsvp.successNo')}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedAttendance(null)}
                  className="px-5 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3ECE1] text-[#6B1D2F] border border-[#B68A2D]/40 text-sm font-medium transition-colors cursor-pointer"
                >
                  {t('rsvp.submitAnother')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FDECEC] border border-[#6B1D2F]/30 text-sm text-[#6B1D2F]"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rsvp-fullName" className="block text-sm font-medium text-[#221814] mb-1.5">
                    {t('rsvp.fullNameLabel')}
                  </label>
                  <input
                    id="rsvp-fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    placeholder={t('rsvp.fullNamePlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#6B1D2F]">{t(`rsvp.errors.${errors.fullName}`)}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rsvp-email" className="block text-sm font-medium text-[#221814] mb-1.5">
                    {t('rsvp.emailLabel')}
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder={t('rsvp.emailPlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#6B1D2F]">{t(`rsvp.errors.${errors.email}`)}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rsvp-phone" className="block text-sm font-medium text-[#221814] mb-1.5">
                    {t('rsvp.phoneLabel')}
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder={t('rsvp.phonePlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#6B1D2F]">{t(`rsvp.errors.${errors.phone}`)}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rsvp-guests" className="block text-sm font-medium text-[#221814] mb-1.5">
                    {t('rsvp.guestsLabel')}
                  </label>
                  <select
                    id="rsvp-guests"
                    value={form.guestsCount}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, guestsCount: Number(e.target.value) }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={num}>
                        {formatNumber(num, language)}
                      </option>
                    ))}
                  </select>
                  {errors.guestsCount && (
                    <p className="mt-1 text-xs text-[#6B1D2F]">{t(`rsvp.errors.${errors.guestsCount}`)}</p>
                  )}
                </div>
              </div>

              {/* Attendance Radio Toggle */}
              <div>
                <span className="block text-sm font-medium text-[#221814] mb-2">
                  {t('rsvp.attendanceLabel')}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      form.attendance === 'yes'
                        ? 'bg-[#6B1D2F]/5 border-[#6B1D2F] text-[#6B1D2F]'
                        : 'bg-[#FAF7F2]/50 border-[#B68A2D]/30 text-[#61524B]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="yes"
                      checked={form.attendance === 'yes'}
                      onChange={() => setForm((f) => ({ ...f, attendance: 'yes' }))}
                      className="accent-[#6B1D2F]"
                    />
                    <span className="text-sm font-medium">{t('rsvp.attendYes')}</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      form.attendance === 'no'
                        ? 'bg-[#6B1D2F]/5 border-[#6B1D2F] text-[#6B1D2F]'
                        : 'bg-[#FAF7F2]/50 border-[#B68A2D]/30 text-[#61524B]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="no"
                      checked={form.attendance === 'no'}
                      onChange={() => setForm((f) => ({ ...f, attendance: 'no' }))}
                      className="accent-[#6B1D2F]"
                    />
                    <span className="text-sm font-medium">{t('rsvp.attendNo')}</span>
                  </label>
                </div>
              </div>

              {/* Dietary Preferences */}
              <div>
                <label htmlFor="rsvp-dietary" className="block text-sm font-medium text-[#221814] mb-1.5">
                  {t('rsvp.dietaryLabel')}
                </label>
                <select
                  id="rsvp-dietary"
                  value={form.dietaryPreference}
                  onChange={(e) => setForm((f) => ({ ...f, dietaryPreference: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                >
                  {dietaryKeys.map((dk) => (
                    <option key={dk} value={dk}>
                      {t(`rsvp.dietaryOptions.${dk}`)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Personal Message */}
              <div>
                <label htmlFor="rsvp-message" className="block text-sm font-medium text-[#221814] mb-1.5">
                  {t('rsvp.messageLabel')}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder={t('rsvp.messagePlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? t('rsvp.submitting') : t('rsvp.submitButton')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

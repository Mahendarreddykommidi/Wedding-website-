import React, { useEffect, useState } from 'react';
import { Heart, Send } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import { CURATED_INITIAL_WISHES, type WishItem } from '../data/weddingData';
import {
  formatDateTime,
  formatNumber,
  validateWishInput,
  type WishInput,
  type WishValidationErrorKey,
} from '../utils/weddingLogic';
import { TempleDivider } from './CulturalMotifs';

export function GuestWishes() {
  const { language, t } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(CURATED_INITIAL_WISHES);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState<WishInput>({ guestName: '', relation: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<'guestName' | 'message', WishValidationErrorKey>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [postedNotice, setPostedNotice] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadWishes() {
      const path = 'wishes';
      try {
        const q = query(
          collection(db, path),
          where('status', '==', 'approved'),
          limit(40)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const dbWishes: WishItem[] = snap.docs
          .map((d) => {
            const data = d.data();
            const ts = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now();
            return {
              id: d.id,
              guestName: String(data.guestName ?? ''),
              relation: String(data.relation ?? ''),
              message: String(data.message ?? ''),
              language: (data.language === 'en' ? 'en' : 'te') as 'en' | 'te',
              likesCount: Number(data.likesCount ?? 0),
              status: (data.status === 'hidden' ? 'hidden' : 'approved') as 'approved' | 'hidden',
              createdAtMs: ts,
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setWishes([...dbWishes, ...CURATED_INITIAL_WISHES]);
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch {
          // Keep curated initial wishes if index/network not ready
        }
      }
    }
    void loadWishes();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setPostedNotice(false);

    const validation = validateWishInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const id = `wish_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const path = `wishes/${id}`;

    try {
      await setDoc(doc(db, 'wishes', id), {
        guestName: form.guestName.trim().slice(0, 80),
        relation: form.relation.trim().slice(0, 60),
        message: form.message.trim().slice(0, 500),
        language,
        likesCount: 0,
        status: 'approved',
        createdAt: serverTimestamp(),
      });

      const newWish: WishItem = {
        id,
        guestName: form.guestName.trim(),
        relation: form.relation.trim(),
        message: form.message.trim(),
        language,
        likesCount: 0,
        status: 'approved',
        createdAtMs: Date.now(),
      };
      setWishes((prev) => [newWish, ...prev]);
      setForm({ guestName: '', relation: '', message: '' });
      setPostedNotice(true);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        setSubmitError(t('wishes.errors.submitFailed'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (wish: WishItem) => {
    if (likedIds[wish.id]) return;
    setLikedIds((prev) => ({ ...prev, [wish.id]: true }));
    setWishes((prev) =>
      prev.map((w) => (w.id === wish.id ? { ...w, likesCount: w.likesCount + 1 } : w))
    );

    if (wish.isCurated) return;

    const path = `wishes/${wish.id}`;
    try {
      await updateDoc(doc(db, 'wishes', wish.id), {
        likesCount: increment(1),
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        // Revert optimistic update on failure
        setLikedIds((prev) => ({ ...prev, [wish.id]: false }));
        setWishes((prev) =>
          prev.map((w) => (w.id === wish.id ? { ...w, likesCount: Math.max(0, w.likesCount - 1) } : w))
        );
      }
    }
  };

  return (
    <section id="wishes" className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('wishes.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('wishes.sectionSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Wish Submission Card */}
          <div className="lg:col-span-5 bg-white temple-frame rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {submitError && (
                <div role="alert" className="p-3 rounded-lg bg-[#FDECEC] text-xs text-[#6B1D2F]">
                  {submitError}
                </div>
              )}
              {postedNotice && (
                <div role="status" className="p-3 rounded-lg bg-[#E9F5EE] text-xs text-[#1C4532] font-medium">
                  {t('wishes.successBanner')}
                </div>
              )}

              <div>
                <label htmlFor="wish-name" className="block text-sm font-medium text-[#221814] mb-1.5">
                  {t('wishes.nameLabel')}
                </label>
                <input
                  id="wish-name"
                  type="text"
                  required
                  value={form.guestName}
                  onChange={(e) => setForm((f) => ({ ...f, guestName: e.target.value }))}
                  placeholder={t('wishes.namePlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                />
                {errors.guestName && (
                  <p className="mt-1 text-xs text-[#6B1D2F]">{t(`wishes.errors.${errors.guestName}`)}</p>
                )}
              </div>

              <div>
                <label htmlFor="wish-relation" className="block text-sm font-medium text-[#221814] mb-1.5">
                  {t('wishes.relationLabel')}
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  value={form.relation}
                  onChange={(e) => setForm((f) => ({ ...f, relation: e.target.value }))}
                  placeholder={t('wishes.relationPlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                />
              </div>

              <div>
                <label htmlFor="wish-message" className="block text-sm font-medium text-[#221814] mb-1.5">
                  {t('wishes.messageLabel')}
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder={t('wishes.messagePlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#B68A2D]/40 bg-[#FAF7F2]/50 text-sm text-[#221814] focus:outline-none focus:ring-2 focus:ring-[#6B1D2F]/30 focus:border-[#6B1D2F]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#6B1D2F]">{t(`wishes.errors.${errors.message}`)}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? t('wishes.submitting') : t('wishes.submitButton')}</span>
              </button>
            </form>
          </div>

          {/* Wishes Display Grid */}
          <div className="lg:col-span-7 space-y-4">
            {wishes.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#B68A2D]/25 p-8 text-center text-sm text-[#61524B]">
                {t('wishes.empty')}
              </div>
            ) : (
              wishes.map((wish) => {
                const liked = Boolean(likedIds[wish.id]);
                return (
                  <article
                    key={wish.id}
                    className="bg-white rounded-2xl border border-[#B68A2D]/25 p-6 flex flex-col gap-3"
                  >
                    <p className="text-sm sm:text-base text-[#221814] leading-relaxed">
                      “{wish.message}”
                    </p>
                    <div className="pt-3 border-t border-[#B68A2D]/15 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs sm:text-sm">
                        <span className="font-semibold text-[#6B1D2F]">{wish.guestName}</span>
                        {wish.relation && (
                          <>
                            <span className="mx-1.5 text-[#B68A2D]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#61524B]">{wish.relation}</span>
                          </>
                        )}
                        {wish.createdAtMs > 0 && (
                          <>
                            <span className="mx-1.5 text-[#B68A2D]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#61524B]">
                              {formatDateTime(wish.createdAtMs, language)}
                            </span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLike(wish)}
                        aria-pressed={liked}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          liked
                            ? 'bg-[#6B1D2F] text-white border-[#6B1D2F]'
                            : 'bg-[#FAF7F2] text-[#6B1D2F] border-[#B68A2D]/35 hover:bg-[#F3ECE1]'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{liked ? t('wishes.likedLabel') : t('wishes.likeButton')}</span>
                        <span className="tabular-nums">({formatNumber(wish.likesCount, language)})</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

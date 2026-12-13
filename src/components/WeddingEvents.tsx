import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ExternalLink, MapPin, Shirt } from 'lucide-react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_WEDDING_EVENTS, type WeddingEventItem } from '../data/weddingData';
import { TempleDivider } from './CulturalMotifs';

export function WeddingEvents() {
  const { language, t } = useLanguage();
  const [events, setEvents] = useState<WeddingEventItem[]>(DEFAULT_WEDDING_EVENTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadEvents() {
      const path = 'events';
      try {
        const q = query(collection(db, path), orderBy('order', 'asc'), limit(25));
        const snap = await getDocs(q);
        if (!active) return;
        if (!snap.empty) {
          const loaded: WeddingEventItem[] = snap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              slug: String(d.slug ?? docSnap.id),
              order: Number(d.order ?? 1),
              titleEn: String(d.titleEn ?? ''),
              titleTe: String(d.titleTe ?? ''),
              dateEn: String(d.dateEn ?? ''),
              dateTe: String(d.dateTe ?? ''),
              timeEn: String(d.timeEn ?? ''),
              timeTe: String(d.timeTe ?? ''),
              venueEn: String(d.venueEn ?? ''),
              venueTe: String(d.venueTe ?? ''),
              addressEn: String(d.addressEn ?? ''),
              addressTe: String(d.addressTe ?? ''),
              dressCodeEn: String(d.dressCodeEn ?? ''),
              dressCodeTe: String(d.dressCodeTe ?? ''),
              descriptionEn: String(d.descriptionEn ?? ''),
              descriptionTe: String(d.descriptionTe ?? ''),
              imageUrl: String(d.imageUrl ?? DEFAULT_WEDDING_EVENTS[0].imageUrl),
              lat: Number(d.lat ?? 17.3313),
              lng: Number(d.lng ?? 78.4673),
            };
          });
          setEvents(loaded);
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch {
          // Graceful fallback to default curated events when offline or rules restrict
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadEvents();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="events" className="py-16 md:py-24 bg-[#F3ECE1]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('events.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('events.sectionSubtitle')}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-sm text-[#61524B]">{t('events.loading')}</div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#61524B]">{t('events.empty')}</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((ev, idx) => {
              const title = language === 'te' ? ev.titleTe : ev.titleEn;
              const altTitle = language === 'te' ? ev.titleEn : ev.titleTe;
              const date = language === 'te' ? ev.dateTe : ev.dateEn;
              const time = language === 'te' ? ev.timeTe : ev.timeEn;
              const venue = language === 'te' ? ev.venueTe : ev.venueEn;
              const address = language === 'te' ? ev.addressTe : ev.addressEn;
              const dressCode = language === 'te' ? ev.dressCodeTe : ev.dressCodeEn;
              const description = language === 'te' ? ev.descriptionTe : ev.descriptionEn;
              const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${ev.lat},${ev.lng}`;
              const isFeatureCeremony = idx === 3;

              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className={`bg-white rounded-2xl border border-[#B68A2D]/30 overflow-hidden flex flex-col ${
                    isFeatureCeremony ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#F3ECE1] ${
                      isFeatureCeremony ? 'lg:col-span-5 min-h-[260px] lg:h-full' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={ev.imageUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between gap-5 ${
                      isFeatureCeremony ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-[#B68A2D] mb-1">{altTitle}</p>
                        <h3
                          className={`text-2xl sm:text-[26px] font-semibold text-[#6B1D2F] leading-snug ${
                            language === 'en' ? 'font-display-en' : 'font-telugu'
                          }`}
                        >
                          {title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-[#61524B] leading-relaxed">
                        {description}
                      </p>

                      <dl className="pt-2 space-y-2 text-sm text-[#221814] border-t border-[#B68A2D]/15">
                        <div className="flex items-start gap-2.5">
                          <Calendar className="w-4 h-4 text-[#B68A2D] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <dt className="sr-only">{t('events.dateLabel')}</dt>
                            <dd className="font-medium">{date}</dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Clock className="w-4 h-4 text-[#B68A2D] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <dt className="sr-only">{t('events.timeLabel')}</dt>
                            <dd>{time}</dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#B68A2D] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <dt className="sr-only">{t('events.venueLabel')}</dt>
                            <dd className="font-medium">{venue}</dd>
                            <dd className="text-xs text-[#61524B] mt-0.5">{address}</dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Shirt className="w-4 h-4 text-[#B68A2D] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <dt className="inline font-medium text-[#61524B]">
                              {t('events.dressCodeLabel')}:{' '}
                            </dt>
                            <dd className="inline">{dressCode}</dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    <div className="pt-2">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#6B1D2F] text-[#6B1D2F] hover:text-white border border-[#B68A2D]/40 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                      >
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>{t('events.directionsButton')}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

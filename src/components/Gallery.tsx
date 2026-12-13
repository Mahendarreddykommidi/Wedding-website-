import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_GALLERY_PHOTOS, type GalleryPhotoItem } from '../data/weddingData';
import { TempleDivider } from './CulturalMotifs';

type FilterCategory = 'all' | GalleryPhotoItem['category'];

export function Gallery() {
  const { language, t } = useLanguage();
  const [photos, setPhotos] = useState<GalleryPhotoItem[]>(DEFAULT_GALLERY_PHOTOS);
  const [category, setCategory] = useState<FilterCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    async function loadGallery() {
      const path = 'gallery';
      try {
        const q = query(collection(db, path), orderBy('order', 'asc'), limit(50));
        const snap = await getDocs(q);
        if (!active) return;
        if (!snap.empty) {
          const loaded: GalleryPhotoItem[] = snap.docs.map((docSnap, i) => {
            const d = docSnap.data();
            const aspectOptions = ['aspect-[4/3]', 'aspect-square', 'aspect-[4/5]', 'aspect-[16/10]'];
            return {
              id: docSnap.id,
              titleEn: String(d.titleEn ?? ''),
              titleTe: String(d.titleTe ?? ''),
              captionEn: String(d.captionEn ?? ''),
              captionTe: String(d.captionTe ?? ''),
              category: (d.category as GalleryPhotoItem['category']) ?? 'couple',
              imageUrl: String(d.imageUrl ?? DEFAULT_GALLERY_PHOTOS[0].imageUrl),
              order: Number(d.order ?? i + 1),
              aspectClass: aspectOptions[i % aspectOptions.length],
            };
          });
          setPhotos(loaded);
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch {
          // Graceful fallback to curated default gallery
        }
      }
    }
    void loadGallery();
    return () => {
      active = false;
    };
  }, []);

  const filteredPhotos = useMemo(() => {
    if (category === 'all') return photos;
    return photos.filter((p) => p.category === category);
  }, [photos, category]);

  const categories: FilterCategory[] = [
    'all',
    'preWedding',
    'engagement',
    'couple',
    'family',
    'traditional',
  ];

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('gallery.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('gallery.sectionSubtitle')}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label={t('gallery.sectionTitle')}
        >
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#6B1D2F] text-white shadow-xs'
                    : 'bg-[#F3ECE1] text-[#61524B] hover:text-[#221814] hover:bg-[#EADFD0]'
                }`}
              >
                {t(`gallery.filters.${cat}`)}
              </button>
            );
          })}
        </div>

        {filteredPhotos.length === 0 ? (
          <p className="text-center py-12 text-sm text-[#61524B]">{t('gallery.empty')}</p>
        ) : (
          /* Masonry Columns Grid */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => {
              const title = language === 'te' ? photo.titleTe : photo.titleEn;
              const caption = language === 'te' ? photo.captionTe : photo.captionEn;

              return (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35 }}
                  className="break-inside-avoid bg-white rounded-2xl border border-[#B68A2D]/25 overflow-hidden group"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6B1D2F]"
                  >
                    <div className={`overflow-hidden bg-[#F3ECE1] ${photo.aspectClass ?? 'aspect-[4/3]'}`}>
                      <img
                        src={photo.imageUrl}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="p-4 sm:p-5">
                      <p className="text-xs text-[#B68A2D] font-medium mb-1">
                        {t(`gallery.filters.${photo.category}`)}
                      </p>
                      <h3
                        className={`text-lg font-semibold text-[#6B1D2F] ${
                          language === 'en' ? 'font-display-en text-xl' : 'font-telugu'
                        }`}
                      >
                        {title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#61524B] leading-relaxed">
                        {caption}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'te' ? activePhoto.titleTe : activePhoto.titleEn}
          className="fixed inset-0 z-50 bg-[#1A0D0E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label={t('gallery.closeLightbox')}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>

          {filteredPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label={t('gallery.prevPhoto')}
                className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={t('gallery.nextPhoto')}
                className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={activePhoto.imageUrl}
              alt={language === 'te' ? activePhoto.titleTe : activePhoto.titleEn}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-white space-y-1">
              <p className="text-lg sm:text-xl font-semibold">
                {language === 'te' ? activePhoto.titleTe : activePhoto.titleEn}
              </p>
              <p className="text-xs sm:text-sm text-[#F3ECE1]/85">
                {language === 'te' ? activePhoto.captionTe : activePhoto.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

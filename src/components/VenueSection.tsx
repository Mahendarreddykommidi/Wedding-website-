import React, { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VENUE_COORDS, WEDDING_IMAGES } from '../data/weddingData';
import { TempleDivider } from './CulturalMotifs';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function VenueMapPin({ title, address }: { title: string; address: string }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={VENUE_COORDS}
        title={title}
        onClick={() => setOpen(true)}
      >
        <Pin background="#6B1D2F" borderColor="#B68A2D" glyphColor="#FAF7F2" />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setOpen(false)}>
          <div className="p-1 text-xs text-[#221814]">
            <p className="font-semibold text-[#6B1D2F] mb-1">{title}</p>
            <p className="text-[#61524B]">{address}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function VenueSection({ quotaExceeded = false }: { quotaExceeded?: boolean }) {
  const { language, t } = useLanguage();
  const [initialMapLanguage] = useState(language);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDS.lat},${VENUE_COORDS.lng}`;
  const whatsappUrl = `https://wa.me/919848055110?text=${encodeURIComponent(
    language === 'te'
      ? 'నమస్కారం! అనన్య & అర్జున్ వివాహ వేదిక వివరాల గురించి సంప్రదిస్తున్నాను.'
      : 'Hello! Reaching out regarding Ananya & Arjun wedding venue & hospitality.'
  )}`;

  return (
    <section id="venue" className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('venue.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('venue.sectionSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Venue Info & Location Photograph */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#B68A2D]/30 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] bg-[#F3ECE1] overflow-hidden">
                <img
                  src={WEDDING_IMAGES.venueCourtyard}
                  alt={t('venue.venueName')}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <div>
                  <h3
                    className={`text-2xl font-semibold text-[#6B1D2F] ${
                      language === 'en' ? 'font-display-en' : 'font-telugu'
                    }`}
                  >
                    {t('venue.venueName')}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#61524B] flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#B68A2D] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t('venue.address')}</span>
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#61524B] leading-relaxed bg-[#FAF7F2] p-3.5 rounded-xl border border-[#B68A2D]/20">
                  {t('venue.landmarkNote')}
                </p>

                <div className="pt-2 border-t border-[#B68A2D]/20 space-y-2 text-sm text-[#221814]">
                  <p className="font-semibold text-[#6B1D2F]">{t('venue.contactTitle')}</p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#B68A2D] shrink-0" aria-hidden="true" />
                    <span>{t('venue.familyContact')}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#B68A2D] shrink-0" aria-hidden="true" />
                    <span>{t('venue.coordinatorContact')}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#B68A2D] shrink-0" aria-hidden="true" />
                    <span>{t('venue.emailContact')}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{t('venue.directionsButton')}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C4532] hover:bg-[#143325] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('venue.whatsappButton')}</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Container */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#B68A2D]/30 overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col">
            {GOOGLE_MAPS_API_KEY && !quotaExceeded ? (
              <div className="w-full h-full min-h-[380px] sm:min-h-[460px] flex-1">
                <APIProvider
                  apiKey={GOOGLE_MAPS_API_KEY}
                  libraries={['marker']}
                  language={initialMapLanguage}
                  region="IN"
                >
                  <GoogleMap
                    defaultCenter={VENUE_COORDS}
                    defaultZoom={14}
                    mapId="DEMO_MAP_ID"
                    gestureHandling="cooperative"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%', minHeight: '420px' }}
                  >
                    <VenueMapPin
                      title={t('venue.mapPinTitle')}
                      address={t('venue.address')}
                    />
                  </GoogleMap>
                </APIProvider>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#F3ECE1]/40">
                <MapPin className="w-10 h-10 text-[#6B1D2F] mb-3" aria-hidden="true" />
                <p className="text-sm text-[#61524B] max-w-md mb-4">
                  {t('venue.mapQuotaFallback')}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6B1D2F] text-white text-sm font-medium hover:bg-[#4E1220] transition-colors"
                >
                  <span>{t('venue.directionsButton')}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

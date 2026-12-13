import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
  useFirebase,
} from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import {
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_WEDDING_EVENTS,
  WEDDING_IMAGES,
  type GalleryPhotoItem,
  type WeddingEventItem,
  type WishItem,
} from '../data/weddingData';
import {
  computeRsvpStats,
  filterRsvps,
  formatNumber,
  type RsvpRecord,
} from '../utils/weddingLogic';
import { TempleDivider } from './CulturalMotifs';

type AdminTab = 'rsvps' | 'wishes' | 'gallery' | 'events';

const IMAGE_CHOICES = [
  { label: 'Couple Portrait (Mandapam)', url: WEDDING_IMAGES.heroCouple },
  { label: 'Mehendi & Haldi Courtyard', url: WEDDING_IMAGES.mehendiHaldi },
  { label: 'Sangeet Night Pavilion', url: WEDDING_IMAGES.sangeetNight },
  { label: 'Telugu Muhurtham Ceremony', url: WEDDING_IMAGES.muhurtham },
  { label: 'Engagement Gold & Silk', url: WEDDING_IMAGES.engagementRings },
  { label: 'Rajwada Palace Courtyard', url: WEDDING_IMAGES.venueCourtyard },
];

export function AdminDashboard() {
  const { user, authReady, isAdmin, signInWithGoogle, logOut } = useFirebase();
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminTab>('rsvps');

  const [rsvps, setRsvps] = useState<RsvpRecord[]>([]);
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [gallery, setGallery] = useState<GalleryPhotoItem[]>([]);
  const [events, setEvents] = useState<WeddingEventItem[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [attendanceFilter, setAttendanceFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [loadingData, setLoadingData] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Add Gallery Photo form state
  const [newPhoto, setNewPhoto] = useState({
    titleEn: '',
    titleTe: '',
    captionEn: '',
    captionTe: '',
    category: 'couple' as GalleryPhotoItem['category'],
    imageUrl: WEDDING_IMAGES.heroCouple as string,
  });

  // Add / Edit Event form state
  const [eventForm, setEventForm] = useState<Omit<WeddingEventItem, 'id'>>({
    slug: 'reception-afterparty',
    order: 6,
    titleEn: '',
    titleTe: '',
    dateEn: 'Sunday, February 14, 2027',
    dateTe: 'ఆదివారం, ఫిబ్రవరి 14, 2027',
    timeEn: '',
    timeTe: '',
    venueEn: 'Rajwada Heritage Mandapam',
    venueTe: 'రాజవాడ హెరిటేజ్ మండపం',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: '',
    dressCodeTe: '',
    descriptionEn: '',
    descriptionTe: '',
    imageUrl: WEDDING_IMAGES.sangeetNight,
    lat: 17.3313,
    lng: 78.4673,
  });

  const loadAllAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const [rsvpSnap, wishSnap, gallerySnap, eventSnap] = await Promise.all([
        getDocs(query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'), limit(200))),
        getDocs(query(collection(db, 'wishes'), orderBy('createdAt', 'desc'), limit(200))),
        getDocs(query(collection(db, 'gallery'), orderBy('order', 'asc'), limit(100))),
        getDocs(query(collection(db, 'events'), orderBy('order', 'asc'), limit(50))),
      ]);

      setRsvps(
        rsvpSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            fullName: String(v.fullName ?? ''),
            email: String(v.email ?? ''),
            phone: String(v.phone ?? ''),
            guestsCount: Number(v.guestsCount ?? 1),
            attendance: v.attendance === 'no' ? 'no' : 'yes',
            dietaryPreference: String(v.dietaryPreference ?? 'vegetarian'),
            message: String(v.message ?? ''),
            language: v.language === 'en' ? 'en' : 'te',
            createdAtMs: v.createdAt?.toMillis ? v.createdAt.toMillis() : 0,
          };
        })
      );

      setWishes(
        wishSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            guestName: String(v.guestName ?? ''),
            relation: String(v.relation ?? ''),
            message: String(v.message ?? ''),
            language: v.language === 'en' ? 'en' : 'te',
            likesCount: Number(v.likesCount ?? 0),
            status: v.status === 'hidden' ? 'hidden' : 'approved',
            createdAtMs: v.createdAt?.toMillis ? v.createdAt.toMillis() : 0,
          };
        })
      );

      setGallery(
        gallerySnap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            titleEn: String(v.titleEn ?? ''),
            titleTe: String(v.titleTe ?? ''),
            captionEn: String(v.captionEn ?? ''),
            captionTe: String(v.captionTe ?? ''),
            category: (v.category as GalleryPhotoItem['category']) ?? 'couple',
            imageUrl: String(v.imageUrl ?? WEDDING_IMAGES.heroCouple),
            order: Number(v.order ?? 1),
          };
        })
      );

      setEvents(
        eventSnap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            slug: String(v.slug ?? d.id),
            order: Number(v.order ?? 1),
            titleEn: String(v.titleEn ?? ''),
            titleTe: String(v.titleTe ?? ''),
            dateEn: String(v.dateEn ?? ''),
            dateTe: String(v.dateTe ?? ''),
            timeEn: String(v.timeEn ?? ''),
            timeTe: String(v.timeTe ?? ''),
            venueEn: String(v.venueEn ?? ''),
            venueTe: String(v.venueTe ?? ''),
            addressEn: String(v.addressEn ?? ''),
            addressTe: String(v.addressTe ?? ''),
            dressCodeEn: String(v.dressCodeEn ?? ''),
            dressCodeTe: String(v.dressCodeTe ?? ''),
            descriptionEn: String(v.descriptionEn ?? ''),
            descriptionTe: String(v.descriptionTe ?? ''),
            imageUrl: String(v.imageUrl ?? WEDDING_IMAGES.muhurtham),
            lat: Number(v.lat ?? 17.3313),
            lng: Number(v.lng ?? 78.4673),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin-collections');
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAllAdminData();
    }
  }, [authReady, isAdmin, loadAllAdminData]);

  const stats = useMemo(() => computeRsvpStats(rsvps), [rsvps]);
  const visibleRsvps = useMemo(
    () => filterRsvps(rsvps, searchQuery, attendanceFilter),
    [rsvps, searchQuery, attendanceFilter]
  );

  const handleToggleRsvpAttendance = async (item: RsvpRecord) => {
    const next = item.attendance === 'yes' ? 'no' : 'yes';
    try {
      await updateDoc(doc(db, 'rsvps', item.id), { attendance: next });
      setRsvps((prev) => prev.map((r) => (r.id === item.id ? { ...r, attendance: next } : r)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `rsvps/${item.id}`);
    }
  };

  const handleDeleteRsvp = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'rsvps', id));
      setRsvps((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `rsvps/${id}`);
    }
  };

  const handleToggleWishStatus = async (item: WishItem) => {
    const nextStatus = item.status === 'approved' ? 'hidden' : 'approved';
    try {
      await updateDoc(doc(db, 'wishes', item.id), { status: nextStatus });
      setWishes((prev) => prev.map((w) => (w.id === item.id ? { ...w, status: nextStatus } : w)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `wishes/${item.id}`);
    }
  };

  const handleDeleteWish = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'wishes', id));
      setWishes((prev) => prev.filter((w) => w.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `wishes/${id}`);
    }
  };

  const handleSeedDefaults = async () => {
    setSyncing(true);
    setStatusMessage(null);
    try {
      for (const ev of DEFAULT_WEDDING_EVENTS) {
        const { id, ...rest } = ev;
        await setDoc(doc(db, 'events', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      }
      for (const ph of DEFAULT_GALLERY_PHOTOS) {
        const { id, aspectClass: _unused, ...rest } = ph;
        await setDoc(doc(db, 'gallery', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      await loadAllAdminData();
      setStatusMessage(t('admin.syncedSuccess'));
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'events-and-gallery');
    } finally {
      setSyncing(false);
    }
  };

  const handleAddGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPhoto.titleEn.trim().length < 2 || newPhoto.titleTe.trim().length < 2) return;
    const id = `photo_${Date.now()}`;
    try {
      await setDoc(doc(db, 'gallery', id), {
        titleEn: newPhoto.titleEn.trim().slice(0, 100),
        titleTe: newPhoto.titleTe.trim().slice(0, 120),
        captionEn: newPhoto.captionEn.trim().slice(0, 240),
        captionTe: newPhoto.captionTe.trim().slice(0, 300),
        category: newPhoto.category,
        imageUrl: newPhoto.imageUrl,
        order: gallery.length + 1,
        createdAt: serverTimestamp(),
      });
      setNewPhoto({
        titleEn: '',
        titleTe: '',
        captionEn: '',
        captionTe: '',
        category: 'couple',
        imageUrl: WEDDING_IMAGES.heroCouple,
      });
      await loadAllAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `gallery/${id}`);
    }
  };

  const handleDeletePhoto = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
      setGallery((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (eventForm.titleEn.trim().length < 2 || eventForm.titleTe.trim().length < 2) return;
    const safeSlug = eventForm.slug.replace(/[^a-zA-Z0-9_-]/g, '') || `event-${Date.now()}`;
    const id = `event-${safeSlug}`;
    try {
      await setDoc(doc(db, 'events', id), {
        ...eventForm,
        slug: safeSlug,
        order: Number(eventForm.order),
        lat: Number(eventForm.lat),
        lng: Number(eventForm.lng),
        updatedAt: serverTimestamp(),
      });
      await loadAllAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `events/${id}`);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'events', id));
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `events/${id}`);
    }
  };

  if (!authReady) {
    return (
      <section className="py-20 bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center">
        <p className="text-sm text-[#61524B]">{t('events.loading')}</p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="py-20 bg-[#FAF7F2] min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white temple-frame rounded-2xl p-8 text-center space-y-5">
          <h1
            className={`text-3xl font-semibold text-[#6B1D2F] ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('admin.signInPromptTitle')}
          </h1>
          <TempleDivider />
          <p className="text-sm text-[#61524B] leading-relaxed">{t('admin.signInPromptBody')}</p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6B1D2F] hover:bg-[#4E1220] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>{t('admin.signInButton')}</span>
          </button>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="py-20 bg-[#FAF7F2] min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white temple-frame rounded-2xl p-8 text-center space-y-5">
          <ShieldAlert className="w-10 h-10 text-[#6B1D2F] mx-auto" aria-hidden="true" />
          <h1
            className={`text-2xl font-semibold text-[#6B1D2F] ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('admin.unauthorizedTitle')}
          </h1>
          <p className="text-sm text-[#61524B]">
            {t('admin.unauthorizedBody', { email: user.email ?? '' })}
          </p>
          <button
            type="button"
            onClick={() => void logOut()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#B68A2D]/40 text-sm font-medium text-[#6B1D2F] hover:bg-[#F3ECE1] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>{t('admin.signOutButton')}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-[#FAF7F2] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B68A2D]/25 pb-6">
          <div>
            <h1
              className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] ${
                language === 'en' ? 'font-display-en' : 'font-telugu'
              }`}
            >
              {t('admin.title')}
            </h1>
            <p className="mt-1 text-sm text-[#61524B]">{t('admin.subtitle')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleSeedDefaults()}
              disabled={syncing}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C4532] hover:bg-[#143325] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{syncing ? t('admin.seeding') : t('admin.seedDefaultsButton')}</span>
            </button>

            <button
              type="button"
              onClick={() => void logOut()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#B68A2D]/40 text-[#6B1D2F] text-xs sm:text-sm font-medium hover:bg-[#F3ECE1] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{t('admin.signOutButton')}</span>
            </button>
          </div>
        </div>

        {statusMessage && (
          <div
            role="status"
            className="p-3.5 rounded-xl bg-[#E9F5EE] border border-[#1C4532]/25 text-sm text-[#1C4532] flex items-center gap-2"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* 4 KPI Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: t('admin.stats.totalRegistrations'), value: stats.totalRegistrations },
            { label: t('admin.stats.attending'), value: stats.attendingResponses },
            { label: t('admin.stats.declined'), value: stats.declinedResponses },
            { label: t('admin.stats.totalGuests'), value: stats.totalConfirmedGuests },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-[#B68A2D]/30 p-5"
            >
              <p className="text-xs sm:text-sm text-[#61524B]">{stat.label}</p>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#6B1D2F] tabular-nums">
                {formatNumber(stat.value, language)}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#B68A2D]/20 pb-3" role="tablist">
          {(['rsvps', 'wishes', 'gallery', 'events'] as AdminTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-[#6B1D2F] text-white'
                  : 'bg-[#F3ECE1] text-[#61524B] hover:text-[#221814]'
              }`}
            >
              {t(`admin.tabs.${tab}`)}
            </button>
          ))}
        </div>

        {loadingData ? (
          <p className="text-sm text-[#61524B] py-8">{t('events.loading')}</p>
        ) : activeTab === 'rsvps' ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-[#61524B] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('admin.searchPlaceholder')}
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#B68A2D]/40 bg-white text-sm text-[#221814]"
                />
              </div>

              <div className="inline-flex rounded-lg border border-[#B68A2D]/35 bg-white p-0.5">
                {(['all', 'yes', 'no'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setAttendanceFilter(f)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                      attendanceFilter === f
                        ? 'bg-[#6B1D2F] text-white'
                        : 'text-[#61524B] hover:text-[#221814]'
                    }`}
                  >
                    {f === 'all'
                      ? t('admin.filterAll')
                      : f === 'yes'
                        ? t('admin.filterYes')
                        : t('admin.filterNo')}
                  </button>
                ))}
              </div>
            </div>

            {visibleRsvps.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#B68A2D]/25 p-8 text-center text-sm text-[#61524B]">
                {t('admin.noRsvps')}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-[#B68A2D]/30 overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#B68A2D]/20 bg-[#F3ECE1]/60 text-xs font-semibold text-[#6B1D2F]">
                      <th className="py-3 px-4">{t('admin.table.name')}</th>
                      <th className="py-3 px-4">{t('admin.table.contact')}</th>
                      <th className="py-3 px-4">{t('admin.table.guests')}</th>
                      <th className="py-3 px-4">{t('admin.table.status')}</th>
                      <th className="py-3 px-4">{t('admin.table.dietary')}</th>
                      <th className="py-3 px-4">{t('admin.table.message')}</th>
                      <th className="py-3 px-4 text-right">{t('admin.table.actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#B68A2D]/15">
                    {visibleRsvps.map((r) => (
                      <tr key={r.id} className="hover:bg-[#FAF7F2]/60">
                        <td className="py-3 px-4 font-medium text-[#221814]">{r.fullName}</td>
                        <td className="py-3 px-4 text-xs text-[#61524B]">
                          <div>{r.email}</div>
                          <div>{r.phone}</div>
                        </td>
                        <td className="py-3 px-4 tabular-nums">
                          {formatNumber(r.guestsCount, language)}
                        </td>
                        <td className="py-3 px-4 text-xs font-medium">
                          <span
                            className={
                              r.attendance === 'yes' ? 'text-[#1C4532]' : 'text-[#6B1D2F]'
                            }
                          >
                            {r.attendance === 'yes' ? t('admin.filterYes') : t('admin.filterNo')}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#61524B]">
                          {t(`rsvp.dietaryOptions.${r.dietaryPreference}`)}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#61524B] max-w-xs truncate">
                          {r.message || '—'}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => void handleToggleRsvpAttendance(r)}
                            className="px-2.5 py-1 rounded border border-[#B68A2D]/40 text-xs font-medium text-[#6B1D2F] hover:bg-[#F3ECE1] cursor-pointer"
                          >
                            {t('admin.toggleStatus')}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteRsvp(r.id)}
                            aria-label={`${t('admin.delete')} ${r.fullName}`}
                            className="p-1.5 rounded text-[#6B1D2F] hover:bg-[#FDECEC] cursor-pointer inline-flex align-middle"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : activeTab === 'wishes' ? (
          <div className="space-y-4">
            {wishes.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#B68A2D]/25 p-8 text-center text-sm text-[#61524B]">
                {t('admin.noWishes')}
              </div>
            ) : (
              wishes.map((w) => (
                <div
                  key={w.id}
                  className="bg-white rounded-xl border border-[#B68A2D]/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#6B1D2F] text-sm">{w.guestName}</span>
                      {w.relation && <span className="text-[#61524B]">· {w.relation}</span>}
                      <span
                        className={`font-medium ${
                          w.status === 'approved' ? 'text-[#1C4532]' : 'text-[#61524B]'
                        }`}
                      >
                        · {w.status === 'approved' ? t('admin.approvedBadge') : t('admin.hiddenBadge')}
                      </span>
                    </div>
                    <p className="text-sm text-[#221814]">{w.message}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleToggleWishStatus(w)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B68A2D]/40 text-xs font-medium text-[#6B1D2F] hover:bg-[#F3ECE1] cursor-pointer"
                    >
                      {w.status === 'approved' ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('admin.hide')}</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('admin.approve')}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteWish(w.id)}
                      aria-label={`${t('admin.delete')} ${w.guestName}`}
                      className="p-2 rounded-lg text-[#6B1D2F] hover:bg-[#FDECEC] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : activeTab === 'gallery' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddGalleryPhoto}
              className="lg:col-span-5 bg-white rounded-xl border border-[#B68A2D]/30 p-6 space-y-4 h-fit"
            >
              <h2 className="text-lg font-semibold text-[#6B1D2F]">{t('admin.addGalleryTitle')}</h2>
              <input
                type="text"
                required
                value={newPhoto.titleEn}
                onChange={(e) => setNewPhoto((p) => ({ ...p, titleEn: e.target.value }))}
                placeholder={t('admin.photoTitleEn')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={newPhoto.titleTe}
                onChange={(e) => setNewPhoto((p) => ({ ...p, titleTe: e.target.value }))}
                placeholder={t('admin.photoTitleTe')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                value={newPhoto.captionEn}
                onChange={(e) => setNewPhoto((p) => ({ ...p, captionEn: e.target.value }))}
                placeholder={t('admin.photoCaptionEn')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                value={newPhoto.captionTe}
                onChange={(e) => setNewPhoto((p) => ({ ...p, captionTe: e.target.value }))}
                placeholder={t('admin.photoCaptionTe')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <select
                value={newPhoto.category}
                onChange={(e) =>
                  setNewPhoto((p) => ({
                    ...p,
                    category: e.target.value as GalleryPhotoItem['category'],
                  }))
                }
                aria-label={t('admin.photoCategory')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              >
                {(['preWedding', 'engagement', 'couple', 'family', 'traditional'] as const).map(
                  (c) => (
                    <option key={c} value={c}>
                      {t(`gallery.filters.${c}`)}
                    </option>
                  )
                )}
              </select>
              <select
                value={newPhoto.imageUrl}
                onChange={(e) => setNewPhoto((p) => ({ ...p, imageUrl: e.target.value }))}
                aria-label={t('admin.photoImageSelect')}
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              >
                {IMAGE_CHOICES.map((img) => (
                  <option key={img.url} value={img.url}>
                    {img.label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#6B1D2F] text-white text-sm font-medium hover:bg-[#4E1220] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{t('admin.addPhotoButton')}</span>
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((ph) => (
                <div
                  key={ph.id}
                  className="bg-white rounded-xl border border-[#B68A2D]/30 overflow-hidden flex flex-col justify-between"
                >
                  <img
                    src={ph.imageUrl}
                    alt={language === 'te' ? ph.titleTe : ph.titleEn}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#6B1D2F]">
                        {language === 'te' ? ph.titleTe : ph.titleEn}
                      </p>
                      <p className="text-xs text-[#61524B]">
                        {t(`gallery.filters.${ph.category}`)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeletePhoto(ph.id)}
                      aria-label={`${t('admin.delete')} ${ph.titleEn}`}
                      className="p-2 rounded-lg text-[#6B1D2F] hover:bg-[#FDECEC] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveEvent}
              className="lg:col-span-5 bg-white rounded-xl border border-[#B68A2D]/30 p-6 space-y-3 h-fit"
            >
              <h2 className="text-lg font-semibold text-[#6B1D2F]">{t('admin.addEventTitle')}</h2>
              <input
                type="text"
                required
                value={eventForm.slug}
                onChange={(e) => setEventForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="slug (e.g. sangeet)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.titleEn}
                onChange={(e) => setEventForm((f) => ({ ...f, titleEn: e.target.value }))}
                placeholder="Title (English)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.titleTe}
                onChange={(e) => setEventForm((f) => ({ ...f, titleTe: e.target.value }))}
                placeholder="శీర్షిక (తెలుగు)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.timeEn}
                onChange={(e) => setEventForm((f) => ({ ...f, timeEn: e.target.value }))}
                placeholder="Time (English)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.timeTe}
                onChange={(e) => setEventForm((f) => ({ ...f, timeTe: e.target.value }))}
                placeholder="సమయం (తెలుగు)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.dressCodeEn}
                onChange={(e) => setEventForm((f) => ({ ...f, dressCodeEn: e.target.value }))}
                placeholder="Dress Code (English)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <input
                type="text"
                required
                value={eventForm.dressCodeTe}
                onChange={(e) => setEventForm((f) => ({ ...f, dressCodeTe: e.target.value }))}
                placeholder="వస్త్రధారణ (తెలుగు)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <textarea
                rows={2}
                required
                value={eventForm.descriptionEn}
                onChange={(e) => setEventForm((f) => ({ ...f, descriptionEn: e.target.value }))}
                placeholder="Description (English)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <textarea
                rows={2}
                required
                value={eventForm.descriptionTe}
                onChange={(e) => setEventForm((f) => ({ ...f, descriptionTe: e.target.value }))}
                placeholder="వివరణ (తెలుగు)"
                className="w-full px-3 py-2 rounded-lg border border-[#B68A2D]/40 text-sm"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-lg bg-[#6B1D2F] text-white text-sm font-medium hover:bg-[#4E1220] cursor-pointer"
              >
                {t('admin.saveEventButton')}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-xl border border-[#B68A2D]/30 p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-[#6B1D2F]">
                      {language === 'te' ? ev.titleTe : ev.titleEn}
                    </p>
                    <p className="text-xs text-[#61524B] mt-1">
                      {language === 'te' ? ev.dateTe : ev.dateEn} ·{' '}
                      {language === 'te' ? ev.timeTe : ev.timeEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteEvent(ev.id)}
                    aria-label={`${t('admin.delete')} ${ev.titleEn}`}
                    className="p-2 rounded-lg text-[#6B1D2F] hover:bg-[#FDECEC] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

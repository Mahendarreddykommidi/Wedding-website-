import type { Language } from '../utils/weddingLogic';

export const WEDDING_IMAGES = {
  heroCouple: '/src/assets/images/hero_couple_portrait_1797142545048.jpg',
  mehendiHaldi: '/src/assets/images/event_mehendi_haldi_1797142544576.jpg',
  sangeetNight: '/src/assets/images/event_sangeet_night_1797142544315.jpg',
  muhurtham: '/src/assets/images/event_muhurtham_ceremony_1797142545124.jpg',
  engagementRings: '/src/assets/images/story_engagement_rings_1797142545240.jpg',
  venueCourtyard: '/src/assets/images/venue_palace_courtyard_1797142547337.jpg',
} as const;

export interface WeddingEventItem {
  id: string;
  slug: string;
  order: number;
  titleEn: string;
  titleTe: string;
  dateEn: string;
  dateTe: string;
  timeEn: string;
  timeTe: string;
  venueEn: string;
  venueTe: string;
  addressEn: string;
  addressTe: string;
  dressCodeEn: string;
  dressCodeTe: string;
  descriptionEn: string;
  descriptionTe: string;
  imageUrl: string;
  lat: number;
  lng: number;
}

export interface GalleryPhotoItem {
  id: string;
  titleEn: string;
  titleTe: string;
  captionEn: string;
  captionTe: string;
  category: 'preWedding' | 'engagement' | 'couple' | 'family' | 'traditional';
  imageUrl: string;
  order: number;
  aspectClass?: string;
}

export interface WishItem {
  id: string;
  guestName: string;
  relation: string;
  message: string;
  language: Language;
  likesCount: number;
  status: 'approved' | 'hidden';
  createdAtMs: number;
  isCurated?: boolean;
}

export const VENUE_COORDS = {
  lat: 17.3313,
  lng: 78.4673,
};

export const DEFAULT_WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: 'event-mehendi',
    slug: 'mehendi',
    order: 1,
    titleEn: 'Mehendi Ceremony',
    titleTe: 'మెహందీ వేడుక',
    dateEn: 'Friday, February 12, 2027',
    dateTe: 'శుక్రవారం, ఫిబ్రవరి 12, 2027',
    timeEn: '03:30 PM – 07:30 PM',
    timeTe: 'మధ్యాహ్నం 03:30 – రాత్రి 07:30 గం. వరకు',
    venueEn: 'Jasmine Lawn, Rajwada Heritage Courtyard',
    venueTe: 'మల్లెపూల ప్రాంగణం, రాజవాడ హెరిటేజ్',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: 'Emerald Green & Floral Ethnic',
    dressCodeTe: 'పచ్చని సంప్రదాయ వస్త్రధారణ',
    descriptionEn:
      'An intimate afternoon of intricate bridal henna artistry, folk melodies, fresh jasmine bracelets, and Hyderabadi afternoon chai.',
    descriptionTe:
      'గోరింటాకు అందాలు, జానపద గీతాలు, మల్లెపూల గాజులు మరియు సంప్రదాయ అల్పాహార విందుతో సాగే ఆహ్లాదకరమైన వేడుక.',
    imageUrl: WEDDING_IMAGES.mehendiHaldi,
    lat: 17.3315,
    lng: 78.4671,
  },
  {
    id: 'event-haldi',
    slug: 'haldi',
    order: 2,
    titleEn: 'Haldi & Pelli Koduku / Kuthuru',
    titleTe: 'పసుపు వేడుక (పెళ్లి కూతురు & పెళ్లి కొడుకు)',
    dateEn: 'Saturday, February 13, 2027',
    dateTe: 'శనివారం, ఫిబ్రవరి 13, 2027',
    timeEn: '09:30 AM – 12:30 PM',
    timeTe: 'ఉదయం 09:30 – మధ్యాహ్నం 12:30 గం. వరకు',
    venueEn: 'Sunlit Sandstone Courtyard',
    venueTe: 'సూర్యకాంతి ప్రాంగణం, రాజవాడ',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: 'Marigold Yellow & Ivory Cotton/Silk',
    dressCodeTe: 'పసుపు మరియు తెలుపు పట్టు వస్త్రాలు',
    descriptionEn:
      'Sacred turmeric and rosewater blessings accompanied by nadaswaram melodies, mango leaf torans, and traditional Telugu rituals.',
    descriptionTe:
      'మంగళ వాయిద్యాల నడుమ పసుపు, గంధం, గులాబీ నీటితో వధూవరులను శుభ స్నానాలతో ఆశీర్వదించే సంప్రదాయ తెలుగు వేడుక.',
    imageUrl: WEDDING_IMAGES.mehendiHaldi,
    lat: 17.3311,
    lng: 78.4675,
  },
  {
    id: 'event-sangeet',
    slug: 'sangeet',
    order: 3,
    titleEn: 'Sangeet Night',
    titleTe: 'సంగీత్ వేడుక',
    dateEn: 'Saturday, February 13, 2027',
    dateTe: 'శనివారం, ఫిబ్రవరి 13, 2027',
    timeEn: '07:00 PM – 11:30 PM',
    timeTe: 'రాత్రి 07:00 – 11:30 గం. వరకు',
    venueEn: 'Grand Darbar Pavilion',
    venueTe: 'గ్రాండ్ దర్బార్ మంటపం',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: 'Champagne Gold & Maroon Festive Glamour',
    dressCodeTe: 'బంగారు మరియు మెరూన్ రంగు వేడుక వస్త్రాలు',
    descriptionEn:
      'A starlit evening of family dance performances, Carnatic-fusion melodies, and celebratory feasting under crystal chandeliers.',
    descriptionTe:
      'కుటుంబ సభ్యుల నృత్యాలు, శాస్త్రీయ-సంగీత విభావరి మరియు రాజభోజన విందుతో మిలమిలలాడే రాత్రి వేడుక.',
    imageUrl: WEDDING_IMAGES.sangeetNight,
    lat: 17.3314,
    lng: 78.4678,
  },
  {
    id: 'event-ceremony',
    slug: 'wedding-ceremony',
    order: 4,
    titleEn: 'Telugu Wedding Ceremony (Sumuhurtham)',
    titleTe: 'శుభ వివాహ వేడుక (సుముహూర్తం)',
    dateEn: 'Sunday, February 14, 2027',
    dateTe: 'ఆదివారం, ఫిబ్రవరి 14, 2027',
    timeEn: '08:30 AM – 01:00 PM (Muhurtham: 09:42 AM)',
    timeTe: 'ఉదయం 08:30 – 01:00 (సుముహూర్తం: ఉదయం 09:42 గం.లకు)',
    venueEn: 'Rajwada Heritage Mandapam',
    venueTe: 'రాజవాడ హెరిటేజ్ కళ్యాణ మండపం',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: 'Kanjeevaram Silk Sarees & Traditional Dhoti / Kurta',
    dressCodeTe: 'కంచి పట్టు చీరలు మరియు సంప్రదాయ పంచెకట్టు',
    descriptionEn:
      'The sacred Telugu Vivaha featuring Kashi Yatra, Jeelakarra Bellam at the 09:42 AM Muhurtham, Mangalya Dharana, Talambralu, and Saptapadi, followed by traditional banana-leaf Vivaha Bhojanam.',
    descriptionTe:
      'కాశీ యాత్ర, జీలకర్ర బెల్లం, ఉదయం 09:42 సుముహూర్తాన మాంగల్య ధారణ, తలంబ్రాలు మరియు సప్తపది వేడుకల అనంతరం అరటి ఆకులో షడ్రసోపేత వివాహ విందు.',
    imageUrl: WEDDING_IMAGES.muhurtham,
    lat: 17.3313,
    lng: 78.4673,
  },
  {
    id: 'event-reception',
    slug: 'reception',
    order: 5,
    titleEn: 'Grand Reception',
    titleTe: 'రిసెప్షన్ వేడుక',
    dateEn: 'Sunday, February 14, 2027',
    dateTe: 'ఆదివారం, ఫిబ్రవరి 14, 2027',
    timeEn: '07:00 PM – 10:30 PM',
    timeTe: 'రాత్రి 07:00 – 10:30 గం. వరకు',
    venueEn: 'Reflection Pool Terrace, Rajwada Palace',
    venueTe: 'రిఫ్లెక్షన్ పూల్ టెర్రస్, రాజవాడ ప్యాలెస్',
    addressEn: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    addressTe: 'ఇంజిన్ బౌలి, ఫలక్‌నుమా, హైదరాబాద్, తెలంగాణ 500053',
    dressCodeEn: 'Evening Silk & Indo-Western Elegance',
    dressCodeTe: 'సాయంత్రపు పట్టు లేదా ఇండో-వెస్టర్న్ వస్త్రాలు',
    descriptionEn:
      'Join the newlyweds for heartfelt blessings, portraits beneath the palace arches, and a royal candlelit dinner.',
    descriptionTe:
      'నూతన వధూవరులను ఆశీర్వదించి, దీపాల వెలుగులో రాజభవన ప్రాంగణంలో విందు ఆరగించే ఆనందమయ సాయంత్రం.',
    imageUrl: WEDDING_IMAGES.venueCourtyard,
    lat: 17.3316,
    lng: 78.4674,
  },
];

export const DEFAULT_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'photo-1',
    titleEn: 'Beneath the Jasmine Canopy',
    titleTe: 'మల్లెపూల పందిరి క్రింద',
    captionEn: 'Pre-wedding golden hour portrait under handwoven floral garlands',
    captionTe: 'సంధ్యావేళ మల్లె, బంతిపూల తోరణాల మధ్య ప్రీ-వెడ్డింగ్ చిత్రం',
    category: 'preWedding',
    imageUrl: WEDDING_IMAGES.heroCouple,
    order: 1,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-2',
    titleEn: 'Heirloom Gold & Kanjeevaram',
    titleTe: 'నిశ్చితార్థపు ఉంగరాలు & కంచి పట్టు',
    captionEn: 'Engagement rings resting on bridal crimson zari silk and fresh jasmine',
    captionTe: 'కంచి పట్టు చీర మరియు మల్లెమొగ్గలపై మెరిసే నిశ్చితార్థపు ఉంగరాలు',
    category: 'engagement',
    imageUrl: WEDDING_IMAGES.engagementRings,
    order: 2,
    aspectClass: 'aspect-square',
  },
  {
    id: 'photo-3',
    titleEn: 'Sacred Fire & Vedic Chants',
    titleTe: 'హోమగుండం సాక్షిగా శుభ పరిణయం',
    captionEn: 'Seated before the sacred Agni at the carved wooden mandapam',
    captionTe: 'శిల్పకళా శోభిత మండపంలో అగ్నిసాక్షిగా మంగళ వేడుక',
    category: 'traditional',
    imageUrl: WEDDING_IMAGES.muhurtham,
    order: 3,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-4',
    titleEn: 'Turmeric & Marigold Morning',
    titleTe: 'పసుపు వేడుక ఉదయం',
    captionEn: 'Family elders blessing the courtyard framed with mango leaf torans',
    captionTe: 'మామిడి తోరణాలు, బంతిపూల అలంకరణల మధ్య కుటుంబ ఆనందాలు',
    category: 'family',
    imageUrl: WEDDING_IMAGES.mehendiHaldi,
    order: 4,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'photo-5',
    titleEn: 'Twilight at Rajwada Pavilion',
    titleTe: 'దీపాల వెలుగులో రాజవాడ ప్రాంగణం',
    captionEn: 'Lantern reflections welcoming guests to the evening celebration',
    captionTe: 'వెలుగుతున్న దీపాల ప్రతిబింబాలతో అతిథులకు స్వాగతం పలికే ప్రాంగణం',
    category: 'couple',
    imageUrl: WEDDING_IMAGES.venueCourtyard,
    order: 5,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'photo-6',
    titleEn: 'Chandeliers & Classical Melodies',
    titleTe: 'సంగీత్ రాత్రి వైభవం',
    captionEn: 'Friends and family gathered under champagne silk drapes for Sangeet',
    captionTe: 'సంగీత్ వేడుకలో ఆత్మీయులందరి ఆనంద నృత్యాలు',
    category: 'family',
    imageUrl: WEDDING_IMAGES.sangeetNight,
    order: 6,
    aspectClass: 'aspect-[4/3]',
  },
];

export const CURATED_INITIAL_WISHES: WishItem[] = [
  {
    id: 'curated-wish-1',
    guestName: 'శ్రీమతి సత్యవతి & శ్రీ రామారావు',
    relation: 'వధువు తాతయ్య & నానమ్మ · గుంటూరు',
    message:
      'అనన్య మరియు అర్జున్ జీవితాంతం సుఖసంతోషాలతో, నిండు నూరేళ్లు ఆయురారోగ్యాలతో వర్ధిల్లాలని మా హృదయపూర్వక ఆశీర్వాదాలు.',
    language: 'te',
    likesCount: 24,
    status: 'approved',
    createdAtMs: new Date('2026-11-20T10:00:00Z').getTime(),
    isCurated: true,
  },
  {
    id: 'curated-wish-2',
    guestName: 'Dr. Meera & Vikram Aditya',
    relation: 'Groom’s Sister & Brother-in-law · Bengaluru',
    message:
      'Counting down every day to February 14! Watching your love story unfold has been pure magic—wishing you a lifetime of laughter and filter coffee mornings.',
    language: 'en',
    likesCount: 18,
    status: 'approved',
    createdAtMs: new Date('2026-11-28T15:30:00Z').getTime(),
    isCurated: true,
  },
  {
    id: 'curated-wish-3',
    guestName: 'కృష్ణమూర్తి కుటుంబం',
    relation: 'స్నేహితులు · హైదరాబాద్',
    message:
      'రెండు అందమైన మనసుల కలయిక ఎంతో ఆనందంగా ఉంది. శుభ వివాహ మహోత్సవంలో పాల్గొనేందుకు మేము ఎంతో ఉత్సాహంగా ఎదురుచూస్తున్నాము!',
    language: 'te',
    likesCount: 15,
    status: 'approved',
    createdAtMs: new Date('2026-12-05T08:15:00Z').getTime(),
    isCurated: true,
  },
];

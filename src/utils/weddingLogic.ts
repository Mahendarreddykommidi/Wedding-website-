export type Language = 'te' | 'en';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export interface RsvpInput {
  fullName: string;
  email: string;
  phone: string;
  guestsCount: number;
  attendance: 'yes' | 'no';
  dietaryPreference: string;
  message: string;
}

export type RsvpValidationErrorKey =
  | 'fullNameRequired'
  | 'emailInvalid'
  | 'phoneInvalid'
  | 'guestsInvalid';

export interface WishInput {
  guestName: string;
  relation: string;
  message: string;
}

export type WishValidationErrorKey = 'nameRequired' | 'messageRequired';

export interface RsvpRecord extends RsvpInput {
  id: string;
  language: Language;
  createdAtMs: number;
}

export interface RsvpStats {
  totalRegistrations: number;
  attendingResponses: number;
  declinedResponses: number;
  totalConfirmedGuests: number;
}

export const WEDDING_MUHURTHAM_ISO = '2027-02-14T09:42:00+05:30';

export function calculateCountdown(targetIso: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+0-9\s\-()]{7,24}$/;

export function validateRsvpInput(input: RsvpInput): Partial<Record<'fullName' | 'email' | 'phone' | 'guestsCount', RsvpValidationErrorKey>> {
  const errors: Partial<Record<'fullName' | 'email' | 'phone' | 'guestsCount', RsvpValidationErrorKey>> = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.fullName = 'fullNameRequired';
  }
  if (trimmedEmail.length < 5 || trimmedEmail.length > 150 || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'emailInvalid';
  }
  if (!PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'phoneInvalid';
  }
  if (!Number.isInteger(input.guestsCount) || input.guestsCount < 1 || input.guestsCount > 15) {
    errors.guestsCount = 'guestsInvalid';
  }
  return errors;
}

export function validateWishInput(input: WishInput): Partial<Record<'guestName' | 'message', WishValidationErrorKey>> {
  const errors: Partial<Record<'guestName' | 'message', WishValidationErrorKey>> = {};
  const trimmedName = input.guestName.trim();
  const trimmedMsg = input.message.trim();

  if (trimmedName.length < 2 || trimmedName.length > 80) {
    errors.guestName = 'nameRequired';
  }
  if (trimmedMsg.length < 3 || trimmedMsg.length > 500) {
    errors.message = 'messageRequired';
  }
  return errors;
}

export function filterRsvps(
  rsvps: RsvpRecord[],
  searchQuery: string,
  attendanceFilter: 'all' | 'yes' | 'no'
): RsvpRecord[] {
  const q = searchQuery.trim().toLowerCase();
  return rsvps.filter((item) => {
    if (attendanceFilter !== 'all' && item.attendance !== attendanceFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.fullName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });
}

export function computeRsvpStats(rsvps: RsvpRecord[]): RsvpStats {
  let attendingResponses = 0;
  let declinedResponses = 0;
  let totalConfirmedGuests = 0;

  for (const rsvp of rsvps) {
    if (rsvp.attendance === 'yes') {
      attendingResponses += 1;
      totalConfirmedGuests += Math.max(1, Math.min(15, rsvp.guestsCount));
    } else {
      declinedResponses += 1;
    }
  }

  return {
    totalRegistrations: rsvps.length,
    attendingResponses,
    declinedResponses,
    totalConfirmedGuests,
  };
}

export function formatNumber(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'te' ? 'te-IN' : 'en-IN').format(value);
}

export function formatCurrency(amount: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'te' ? 'te-IN' : 'en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(ms: number, lang: Language): string {
  if (!ms) return '';
  return new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-IN', {
    dateStyle: 'medium',
  }).format(new Date(ms));
}

export function padTwoDigits(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

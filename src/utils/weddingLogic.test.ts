import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCountdown,
  computeRsvpStats,
  filterRsvps,
  validateRsvpInput,
  validateWishInput,
  type RsvpRecord,
} from './weddingLogic';

test('calculateCountdown returns exact days, hours, minutes, seconds before target', () => {
  const target = '2027-02-14T09:42:00+05:30';
  const targetMs = new Date(target).getTime();
  // 2 days, 3 hours, 15 minutes, 40 seconds before target
  const deltaMs = ((2 * 86400) + (3 * 3600) + (15 * 60) + 40) * 1000;
  const parts = calculateCountdown(target, targetMs - deltaMs);
  assert.equal(parts.isPast, false);
  assert.equal(parts.days, 2);
  assert.equal(parts.hours, 3);
  assert.equal(parts.minutes, 15);
  assert.equal(parts.seconds, 40);
});

test('calculateCountdown returns zeros and isPast=true once date has passed', () => {
  const target = '2027-02-14T09:42:00+05:30';
  const targetMs = new Date(target).getTime();
  const parts = calculateCountdown(target, targetMs + 5000);
  assert.equal(parts.isPast, true);
  assert.equal(parts.days, 0);
  assert.equal(parts.hours, 0);
  assert.equal(parts.minutes, 0);
  assert.equal(parts.seconds, 0);
});

test('validateRsvpInput catches invalid fields and accepts valid bilingual inputs', () => {
  const bad = validateRsvpInput({
    fullName: 'A',
    email: 'not-an-email',
    phone: '12',
    guestsCount: 20,
    attendance: 'yes',
    dietaryPreference: 'vegetarian',
    message: '',
  });
  assert.equal(bad.fullName, 'fullNameRequired');
  assert.equal(bad.email, 'emailInvalid');
  assert.equal(bad.phone, 'phoneInvalid');
  assert.equal(bad.guestsCount, 'guestsInvalid');

  const good = validateRsvpInput({
    fullName: 'శ్రీనివాస రావు',
    email: 'srinivas@example.com',
    phone: '+91 98480 12345',
    guestsCount: 4,
    attendance: 'yes',
    dietaryPreference: 'vegetarian',
    message: 'శుభాకాంక్షలు',
  });
  assert.deepEqual(good, {});
});

test('validateWishInput catches short names and messages', () => {
  const bad = validateWishInput({ guestName: 'K', relation: '', message: 'Hi' });
  assert.equal(bad.guestName, 'nameRequired');
  assert.equal(bad.message, 'messageRequired');

  const good = validateWishInput({
    guestName: 'రాజేశ్వరి',
    relation: 'అత్తయ్య',
    message: 'నూతన వధూవరులకు నిండు నూరేళ్ళు ఆయురారోగ్యాలు కలగాలని ఆశీర్వదిస్తున్నాము.',
  });
  assert.deepEqual(good, {});
});

test('filterRsvps and computeRsvpStats accurately aggregate and filter records', () => {
  const sample: RsvpRecord[] = [
    {
      id: '1',
      fullName: 'Karthik Reddy',
      email: 'karthik@example.com',
      phone: '+91 90000 11111',
      guestsCount: 3,
      attendance: 'yes',
      dietaryPreference: 'vegetarian',
      message: 'Excited!',
      language: 'en',
      createdAtMs: 1000,
    },
    {
      id: '2',
      fullName: 'సుజాత గారు',
      email: 'sujatha@example.com',
      phone: '+91 90000 22222',
      guestsCount: 2,
      attendance: 'no',
      dietaryPreference: 'noPreference',
      message: 'Blessings from Vijayawada',
      language: 'te',
      createdAtMs: 2000,
    },
  ];

  const stats = computeRsvpStats(sample);
  assert.equal(stats.totalRegistrations, 2);
  assert.equal(stats.attendingResponses, 1);
  assert.equal(stats.declinedResponses, 1);
  assert.equal(stats.totalConfirmedGuests, 3);

  assert.equal(filterRsvps(sample, '', 'yes').length, 1);
  assert.equal(filterRsvps(sample, 'sujatha', 'all').length, 1);
  assert.equal(filterRsvps(sample, 'karthik', 'no').length, 0);
});

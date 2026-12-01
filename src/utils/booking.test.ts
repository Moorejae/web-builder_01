import test from 'node:test';
import assert from 'node:assert/strict';
import { ISLANDS } from '../data/islands';
import {
  calculateTripPrice,
  createBookingReference,
  filterIslandsByCategory,
  stepCarouselIndex,
  validateBookingDraft,
  validateContactForm
} from './booking';

test('stepCarouselIndex wraps forward and backward cleanly', () => {
  assert.equal(stepCarouselIndex(0, 1, 4), 1);
  assert.equal(stepCarouselIndex(3, 1, 4), 0);
  assert.equal(stepCarouselIndex(0, -1, 4), 3);
  assert.equal(stepCarouselIndex(2, -1, 4), 1);
  assert.equal(stepCarouselIndex(0, 1, 0), 0);
});

test('filterIslandsByCategory filters matching Brazilian islands accurately', () => {
  assert.equal(filterIslandsByCategory(ISLANDS, 'all').length, 4);
  const diving = filterIslandsByCategory(ISLANDS, 'diving');
  assert.deepEqual(
    diving.map((i) => i.id),
    ['fernando-de-noronha', 'ilha-grande']
  );
  const sailing = filterIslandsByCategory(ISLANDS, 'sailing');
  assert.deepEqual(
    sailing.map((i) => i.id),
    ['ilha-grande', 'ilhabela']
  );
});

test('calculateTripPrice computes accommodation, experiences, and Noronha conservation fees', () => {
  const noronha = ISLANDS[0];
  const result = calculateTripPrice(noronha, 4, 2, 'pousada', ['noronha-snorkel']);

  assert.equal(result.nightlyRateApplied, 420);
  assert.equal(result.accommodationTotal, 1680);
  assert.equal(result.experiencesTotal, 190); // 95 * 2 guests
  assert.equal(result.conservationTotal, 152); // 19 * 4 nights * 2 guests
  assert.equal(result.grandTotal, 2022);
});

test('calculateTripPrice scales nightly rate for eco-villa tier and extra guests', () => {
  const ilhaGrande = ISLANDS[1];
  const result = calculateTripPrice(ilhaGrande, 5, 4, 'eco-villa', []);

  // 265 * 1.45 * (1 + 2 * 0.22) = 265 * 1.45 * 1.44 = 553.32 -> 553
  assert.equal(result.nightlyRateApplied, 553);
  assert.equal(result.accommodationTotal, 2765);
  assert.equal(result.conservationTotal, 0);
  assert.equal(result.grandTotal, 2765);
});

test('validateBookingDraft flags empty fields and accepts complete valid drafts', () => {
  const emptyErrors = validateBookingDraft({
    fullName: '',
    email: 'invalid-email',
    checkInDate: ''
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.checkInDate);

  const okErrors = validateBookingDraft({
    fullName: 'Marina Silva',
    email: 'marina@example.com',
    checkInDate: '2026-08-14'
  });
  assert.deepEqual(okErrors, {});
});

test('validateContactForm validates message length and email', () => {
  const errs = validateContactForm({
    fullName: 'A',
    email: 'bad',
    message: 'Hi'
  });
  assert.ok(errs.fullName);
  assert.ok(errs.email);
  assert.ok(errs.message);

  assert.deepEqual(
    validateContactForm({
      fullName: 'Lucas Andrade',
      email: 'lucas@rio.br',
      message: 'Looking for a 6-night trip across Ilha Grande and Paraty.'
    }),
    {}
  );
});

test('createBookingReference formats deterministic BR reference code', () => {
  assert.equal(createBookingReference('fernando-de-noronha', 2451), 'BR-FDN-3451');
  assert.equal(createBookingReference('ilha-grande', 100), 'BR-IG-1100');
});

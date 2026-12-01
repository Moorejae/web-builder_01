import { Island, IslandCategory, STAY_TIERS, StayTierId } from '../data/islands';

export type CategoryFilter = 'all' | IslandCategory;

export interface TripPriceBreakdown {
  accommodationTotal: number;
  experiencesTotal: number;
  conservationTotal: number;
  grandTotal: number;
  nightlyRateApplied: number;
}

export interface BookingDraft {
  islandId: string;
  nights: number;
  guests: number;
  tierId: StayTierId;
  selectedExperienceIds: string[];
  checkInDate: string;
  fullName: string;
  email: string;
}

export interface ConfirmedBooking {
  referenceCode: string;
  islandId: string;
  islandName: string;
  checkInDate: string;
  nights: number;
  guests: number;
  tierName: string;
  experienceTitles: string[];
  grandTotal: number;
  fullName: string;
  email: string;
  createdAt: string;
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  checkInDate?: string;
  message?: string;
}

export function stepCarouselIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

export function filterIslandsByCategory(islands: Island[], filter: CategoryFilter): Island[] {
  if (filter === 'all') return islands;
  return islands.filter((island) => island.categories.includes(filter));
}

export function calculateTripPrice(
  island: Island,
  nights: number,
  guests: number,
  tierId: StayTierId,
  selectedExperienceIds: string[]
): TripPriceBreakdown {
  const safeNights = Math.max(1, Math.min(21, Math.round(nights)));
  const safeGuests = Math.max(1, Math.min(8, Math.round(guests)));
  const tier = STAY_TIERS.find((t) => t.id === tierId) ?? STAY_TIERS[0];

  const extraGuestFactor = safeGuests > 2 ? 1 + (safeGuests - 2) * 0.22 : 1;
  const nightlyRateApplied = Math.round(island.baseNightlyRate * tier.multiplier * extraGuestFactor);
  const accommodationTotal = nightlyRateApplied * safeNights;

  const selectedSet = new Set(selectedExperienceIds);
  const experiencesTotal = island.experiences
    .filter((exp) => selectedSet.has(exp.id))
    .reduce((sum, exp) => sum + exp.pricePerGuest * safeGuests, 0);

  const conservationTotal = island.conservationFeePerDay * safeNights * safeGuests;
  const grandTotal = accommodationTotal + experiencesTotal + conservationTotal;

  return {
    accommodationTotal,
    experiencesTotal,
    conservationTotal,
    grandTotal,
    nightlyRateApplied
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateBookingDraft(draft: Pick<BookingDraft, 'fullName' | 'email' | 'checkInDate'>): ValidationErrors {
  const errors: ValidationErrors = {};
  if (draft.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(draft.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!draft.checkInDate || !/^\d{4}-\d{2}-\d{2}$/.test(draft.checkInDate)) {
    errors.checkInDate = 'Please select a preferred arrival date.';
  }
  return errors;
}

export function validateContactForm(input: {
  fullName: string;
  email: string;
  message: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please share a few details about your trip (at least 10 characters).';
  }
  return errors;
}

export function createBookingReference(islandId: string, seedNumber: number): string {
  const prefix = islandId
    .split('-')
    .map((part) => part[0]?.toUpperCase() ?? 'B')
    .join('')
    .slice(0, 3)
    .padEnd(2, 'R');
  const code = String(Math.abs(seedNumber) % 9000 + 1000);
  return `BR-${prefix}-${code}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Island, STAY_TIERS, StayTierId } from '../data/islands';
import {
  calculateTripPrice,
  ConfirmedBooking,
  createBookingReference,
  formatCurrency,
  validateBookingDraft,
  ValidationErrors
} from '../utils/booking';

interface BookingDrawerProps {
  islands: Island[];
  initialIslandId: string;
  savedBookings: ConfirmedBooking[];
  onClose: () => void;
  onConfirmBooking: (booking: ConfirmedBooking) => void;
  onRemoveBooking: (referenceCode: string) => void;
}

export function BookingDrawer({
  islands,
  initialIslandId,
  savedBookings,
  onClose,
  onConfirmBooking,
  onRemoveBooking
}: BookingDrawerProps) {
  const [activeTab, setActiveTab] = useState<'plan' | 'saved'>('plan');
  const [islandId, setIslandId] = useState(initialIslandId);
  const [nights, setNights] = useState(4);
  const [guests, setGuests] = useState(2);
  const [tierId, setTierId] = useState<StayTierId>('pousada');
  const [selectedExperienceIds, setSelectedExperienceIds] = useState<string[]>([]);
  const [checkInDate, setCheckInDate] = useState('2026-08-18');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [latestConfirmation, setLatestConfirmation] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    setIslandId(initialIslandId);
    setSelectedExperienceIds([]);
    setLatestConfirmation(null);
    setActiveTab('plan');
  }, [initialIslandId]);

  const island = islands.find((item) => item.id === islandId) ?? islands[0];
  const price = calculateTripPrice(island, nights, guests, tierId, selectedExperienceIds);
  const activeTier = STAY_TIERS.find((t) => t.id === tierId) ?? STAY_TIERS[0];

  const handleIslandChange = (nextId: string) => {
    setIslandId(nextId);
    setSelectedExperienceIds([]);
    setLatestConfirmation(null);
  };

  const toggleExperience = (expId: string) => {
    setSelectedExperienceIds((prev) =>
      prev.includes(expId) ? prev.filter((id) => id !== expId) : [...prev, expId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingDraft({ fullName, email, checkInDate });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const selectedTitles = island.experiences
      .filter((exp) => selectedExperienceIds.includes(exp.id))
      .map((exp) => exp.title);

    const newBooking: ConfirmedBooking = {
      referenceCode: createBookingReference(island.id, Date.now() % 8999 + 1000),
      islandId: island.id,
      islandName: island.name,
      checkInDate,
      nights,
      guests,
      tierName: activeTier.name,
      experienceTitles: selectedTitles,
      grandTotal: price.grandTotal,
      fullName: fullName.trim(),
      email: email.trim(),
      createdAt: new Date().toISOString()
    };

    onConfirmBooking(newBooking);
    setLatestConfirmation(newBooking);
    setFullName('');
    setEmail('');
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#071F22]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Plan your Brazil island trip"
        data-testid="booking-drawer"
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-slide flex h-full w-full max-w-[540px] flex-col bg-white text-[#102A28] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DCEAEA] px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#0D2E30]">
              Brazil Island Trip Planner
            </h2>
            <p className="mt-0.5 text-xs text-[#4B6E70]">
              Tailor your pousada, boat excursions, and dates.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#355557] transition-colors hover:bg-[#ECF5F5] hover:text-[#0D2E30]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Switcher between Plan Stay and Saved Trips */}
        <div className="flex border-b border-[#DCEAEA] bg-[#F6FAFA] px-6 pt-3">
          <button
            type="button"
            onClick={() => setActiveTab('plan')}
            className={`cursor-pointer border-b-2 px-4 pb-3 text-xs font-semibold transition-colors ${
              activeTab === 'plan'
                ? 'border-[#10302E] text-[#0D2E30]'
                : 'border-transparent text-[#58797B] hover:text-[#0D2E30]'
            }`}
          >
            Plan Stay
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`cursor-pointer border-b-2 px-4 pb-3 text-xs font-semibold transition-colors ${
              activeTab === 'saved'
                ? 'border-[#10302E] text-[#0D2E30]'
                : 'border-transparent text-[#58797B] hover:text-[#0D2E30]'
            }`}
          >
            Saved Trips ({savedBookings.length})
          </button>
        </div>

        {/* Drawer Scroll Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'saved' ? (
            savedBookings.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-base font-semibold text-[#0D2E30]">
                  No confirmed trips yet
                </p>
                <p className="mt-2 text-xs text-[#547577]">
                  Configure an island stay in the Plan Stay tab to save a reservation.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('plan')}
                  className="mt-5 cursor-pointer rounded-sm bg-[#10302E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#174441]"
                >
                  Start Planning
                </button>
              </div>
            ) : (
              <div className="space-y-4" data-testid="saved-bookings-list">
                {savedBookings.map((item) => (
                  <div
                    key={item.referenceCode}
                    className="rounded-sm border border-[#DCEAEA] bg-[#F8FCFC] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs font-medium text-[#0D9488]">
                          {item.referenceCode}
                        </p>
                        <h3 className="font-display mt-0.5 text-base font-bold text-[#0D2E30]">
                          {item.islandName}
                        </h3>
                        <p className="mt-1 text-xs text-[#4B6E70]">
                          {item.checkInDate} <span aria-hidden="true">·</span> {item.nights} nights{' '}
                          <span aria-hidden="true">·</span> {item.guests} guests
                        </p>
                        <p className="mt-1 text-xs text-[#4B6E70]">{item.tierName}</p>
                        {item.experienceTitles.length > 0 && (
                          <p className="mt-1.5 text-xs text-[#345456]">
                            Experiences: {item.experienceTitles.join(', ')}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveBooking(item.referenceCode)}
                        aria-label={`Remove trip ${item.referenceCode}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-[#6B888A] hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#E2EEEE] pt-3 text-xs">
                      <span className="text-[#4B6E70]">Booked for {item.fullName}</span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#0D2E30]">
                        {formatCurrency(item.grandTotal)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : latestConfirmation ? (
            <div data-testid="booking-confirmation" className="space-y-6 py-4">
              <div className="flex items-start gap-3.5 rounded-sm border border-[#BCE3DF] bg-[#F0FAF9] p-5">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0D9488]">
                    Reference {latestConfirmation.referenceCode}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#0D2E30]">
                    {latestConfirmation.islandName} reserved
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#355A5C]">
                    We’ve saved your itinerary for {latestConfirmation.fullName} and sent a copy to{' '}
                    <span className="font-medium text-[#0D2E30]">{latestConfirmation.email}</span>.
                  </p>
                </div>
              </div>

              <dl className="space-y-3 rounded-sm border border-[#DCEAEA] p-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#567678]">Arrival</dt>
                  <dd className="font-mono tabular-nums font-medium">{latestConfirmation.checkInDate}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#567678]">Duration & Guests</dt>
                  <dd className="font-medium">
                    {latestConfirmation.nights} nights · {latestConfirmation.guests} guests
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#567678]">Accommodation</dt>
                  <dd className="font-medium">{latestConfirmation.tierName}</dd>
                </div>
                {latestConfirmation.experienceTitles.length > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#567678]">Excursions</dt>
                    <dd className="text-right font-medium">
                      {latestConfirmation.experienceTitles.join(', ')}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#E4EFEF] pt-3">
                  <dt className="font-semibold text-[#0D2E30]">Estimated Total</dt>
                  <dd className="font-mono text-base font-bold tabular-nums text-[#0D2E30]">
                    {formatCurrency(latestConfirmation.grandTotal)}
                  </dd>
                </div>
              </dl>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('saved')}
                  className="flex-1 cursor-pointer rounded-sm bg-[#10302E] px-4 py-3 text-xs font-semibold text-white hover:bg-[#174441]"
                >
                  View Saved Trips ({savedBookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setLatestConfirmation(null)}
                  className="cursor-pointer rounded-sm border border-[#C6DCDC] px-4 py-3 text-xs font-semibold text-[#10302E] hover:bg-[#F1F8F8]"
                >
                  Plan Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Island Selector */}
              <div>
                <label
                  htmlFor="booking-island"
                  className="block text-xs font-semibold text-[#102A28]"
                >
                  Brazilian Island
                </label>
                <select
                  id="booking-island"
                  value={island.id}
                  onChange={(e) => handleIslandChange(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3.5 py-2.5 text-sm font-medium text-[#102A28] focus:border-[#0D9488] focus:outline-none"
                >
                  {islands.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {item.state} (from {formatCurrency(item.baseNightlyRate)}/nt)
                    </option>
                  ))}
                </select>
              </div>

              {/* Arrival Date, Nights, Guests */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-xs font-semibold text-[#102A28]"
                  >
                    Arrival Date
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    value={checkInDate}
                    onChange={(e) => {
                      setCheckInDate(e.target.value);
                      if (errors.checkInDate) {
                        setErrors((prev) => ({ ...prev, checkInDate: undefined }));
                      }
                    }}
                    className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-2.5 py-2 font-mono text-xs text-[#102A28] focus:border-[#0D9488] focus:outline-none"
                  />
                  {errors.checkInDate && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.checkInDate}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#102A28]">Nights</span>
                  <div className="mt-1.5 flex items-center justify-between rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-2 py-1.5">
                    <button
                      type="button"
                      aria-label="Decrease nights"
                      onClick={() => setNights((n) => Math.max(1, n - 1))}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-xs text-[#10302E] hover:bg-[#E6F2F2]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      data-testid="booking-nights-value"
                      className="font-mono text-sm font-semibold tabular-nums"
                    >
                      {nights}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase nights"
                      onClick={() => setNights((n) => Math.min(14, n + 1))}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-xs text-[#10302E] hover:bg-[#E6F2F2]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#102A28]">Guests</span>
                  <div className="mt-1.5 flex items-center justify-between rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-2 py-1.5">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-xs text-[#10302E] hover:bg-[#E6F2F2]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      data-testid="booking-guests-value"
                      className="font-mono text-sm font-semibold tabular-nums"
                    >
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(8, g + 1))}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-xs text-[#10302E] hover:bg-[#E6F2F2]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Stay Tier Selection */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#102A28]">Accommodation Tier</legend>
                <div className="mt-2 space-y-2">
                  {STAY_TIERS.map((tier) => {
                    const selected = tier.id === tierId;
                    return (
                      <label
                        key={tier.id}
                        className={`flex cursor-pointer items-start justify-between gap-3 rounded-sm border p-3.5 transition-colors ${
                          selected
                            ? 'border-[#10302E] bg-[#F2F9F9]'
                            : 'border-[#D9E8E8] bg-white hover:border-[#A8CCCC]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="stay-tier"
                            checked={selected}
                            onChange={() => setTierId(tier.id)}
                            className="mt-1 accent-[#10302E]"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#0D2E30]">
                              {tier.name}
                            </span>
                            <span className="block text-xs text-[#4C6D6F]">{tier.description}</span>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-medium tabular-nums text-[#2A5355]">
                          {tier.multiplier.toFixed(1)}×
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Island Experiences Checkboxes */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#102A28]">
                  Optional {island.name} Excursions
                </legend>
                <div className="mt-2 space-y-2">
                  {island.experiences.map((exp) => {
                    const checked = selectedExperienceIds.includes(exp.id);
                    return (
                      <label
                        key={exp.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? 'border-[#0D9488] bg-[#F0FAF9]'
                            : 'border-[#DCEAEA] bg-white hover:border-[#B5D6D6]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleExperience(exp.id)}
                            className="accent-[#0D9488]"
                          />
                          <div>
                            <span className="block text-xs font-semibold text-[#0D2E30]">
                              {exp.title}
                            </span>
                            <span className="block text-[11px] text-[#567678]">{exp.duration}</span>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-medium tabular-nums text-[#102A28]">
                          +{formatCurrency(exp.pricePerGuest)}/guest
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Live Price Summary */}
              <div className="rounded-sm border border-[#D4E6E6] bg-[#F6FAFA] p-4 text-xs">
                <div className="flex justify-between text-[#426365]">
                  <span>
                    {activeTier.name} ({formatCurrency(price.nightlyRateApplied)} × {nights} nights)
                  </span>
                  <span className="font-mono font-medium tabular-nums text-[#0D2E30]">
                    {formatCurrency(price.accommodationTotal)}
                  </span>
                </div>
                {price.experiencesTotal > 0 && (
                  <div className="mt-2 flex justify-between text-[#426365]">
                    <span>Guided excursions ({guests} guests)</span>
                    <span className="font-mono font-medium tabular-nums text-[#0D2E30]">
                      {formatCurrency(price.experiencesTotal)}
                    </span>
                  </div>
                )}
                {price.conservationTotal > 0 && (
                  <div className="mt-2 flex justify-between text-[#426365]">
                    <span>Noronha marine park fee</span>
                    <span className="font-mono font-medium tabular-nums text-[#0D2E30]">
                      {formatCurrency(price.conservationTotal)}
                    </span>
                  </div>
                )}
                <div className="mt-3 flex items-baseline justify-between border-t border-[#D4E6E6] pt-3">
                  <span className="text-sm font-semibold text-[#0D2E30]">Estimated Total</span>
                  <span
                    data-testid="booking-grand-total"
                    className="font-mono text-lg font-bold tabular-nums text-[#0D2E30]"
                  >
                    {formatCurrency(price.grandTotal)}
                  </span>
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-xs font-semibold text-[#102A28]"
                  >
                    Traveler Name
                  </label>
                  <input
                    id="booking-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Rafael Costa"
                    className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3 py-2 text-sm text-[#102A28] placeholder:text-[#7E9B9D] focus:border-[#0D9488] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-[#102A28]"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="rafael@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3 py-2 text-sm text-[#102A28] placeholder:text-[#7E9B9D] focus:border-[#0D9488] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-sm bg-[#10302E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#174441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
              >
                Confirm Trip Request · {formatCurrency(price.grandTotal)}
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}

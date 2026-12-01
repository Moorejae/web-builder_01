import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Island } from '../data/islands';
import { validateContactForm, ValidationErrors } from '../utils/booking';

interface AboutAndContactProps {
  islands: Island[];
  onReplayIntro: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const ARCHIPELAGO_FACTS = [
  {
    value: '7,491 km',
    label: 'Atlantic Coastline',
    detail: 'Stretching from equatorial Pernambuco reefs to subtropical southern sandbars.'
  },
  {
    value: '21 Islets',
    label: 'Noronha Marine Park',
    detail: 'UNESCO-protected volcanic sanctuary with capped daily visitor conservation.'
  },
  {
    value: '106 Beaches',
    label: 'Car-Free Ilha Grande',
    detail: 'Linked exclusively by coastal wooden schooners and shaded Atlantic forest paths.'
  },
  {
    value: '130+ Falls',
    label: 'Ilhabela State Park',
    detail: 'Mountain rainforest cascades descending directly into sheltered sailing bays.'
  }
];

export function AboutAndContact({
  islands,
  onReplayIntro,
  onNavigateSection
}: AboutAndContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredIsland, setPreferredIsland] = useState(islands[0]?.name ?? 'Fernando de Noronha');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm({ fullName, email, message });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* About Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-y border-[#D7E6E6] bg-white"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#0D9488]">
                Coastal Craft & Conservation
              </p>
              <h2
                id="about-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D2E30] text-balance sm:text-4xl"
              >
                Thoughtful journeys across Brazil’s protected island waters
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#426365]">
                Every itinerary pairs locally owned boutique pousadas with licensed marine guides,
                small-boat crossings, and seasonal timing—so you arrive when the bays are calmest
                and the trails stay uncrowded.
              </p>
            </div>

            {/* Adjacent proof metrics grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {ARCHIPELAGO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-sm border border-[#DFECEC] bg-[#F7FAFA] p-6"
                >
                  <p className="font-display text-3xl font-bold tabular-nums tracking-tight text-[#0D2E30]">
                    {fact.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#164A4D]">{fact.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A6B6D]">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Custom Concierge Inquiry Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-[1280px] px-6 py-20 lg:px-12 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#0D9488]">
              Island Concierge
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D2E30] text-balance"
            >
              Planning a multi-island Brazil route?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#426365]">
              Tell us which coast is calling—whether combining Recife flights to Fernando de Noronha
              with a Costa Verde schooner week—and our local team in Rio and Recife will map transfers
              and tide windows within 24 hours.
            </p>

            <dl className="mt-8 space-y-4 border-t border-[#D7E6E6] pt-6 text-sm">
              <div>
                <dt className="text-xs text-[#5B7B7D]">Direct Desk</dt>
                <dd className="mt-0.5 font-medium text-[#0D2E30]">concierge@brazilislands.com.br</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5B7B7D]">Local Offices</dt>
                <dd className="mt-0.5 font-medium text-[#0D2E30]">
                  Recife (Pernambuco) · Angra dos Reis (Rio de Janeiro)
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#D7E6E6] bg-white p-6 sm:p-8">
              {submitted ? (
                <div
                  data-testid="contact-confirmation"
                  className="flex flex-col items-start gap-4 py-6"
                >
                  <CheckCircle2 className="h-9 w-9 text-[#0D9488]" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0D2E30]">
                      Inquiry received for {preferredIsland}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#426365]">
                      Thank you, {fullName}. Our Brazil coastal specialists will send a custom
                      itinerary outline to <span className="font-medium text-[#0D2E30]">{email}</span>{' '}
                      within one business day.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setMessage('');
                      setErrors({});
                    }}
                    className="mt-2 cursor-pointer rounded-sm border border-[#C6DCDC] px-4 py-2 text-xs font-semibold text-[#10302E] transition-colors hover:bg-[#F0F7F7]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#102A28]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Clara Oliveira"
                        className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#102A28] placeholder:text-[#7E9B9D] focus:border-[#0D9488] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#102A28]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="clara@example.com"
                        className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#102A28] placeholder:text-[#7E9B9D] focus:border-[#0D9488] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-island"
                      className="block text-xs font-semibold text-[#102A28]"
                    >
                      Primary Island Interest
                    </label>
                    <select
                      id="contact-island"
                      value={preferredIsland}
                      onChange={(e) => setPreferredIsland(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#102A28] focus:border-[#0D9488] focus:outline-none"
                    >
                      {islands.map((island) => (
                        <option key={island.id} value={island.name}>
                          {island.name} ({island.state})
                        </option>
                      ))}
                      <option value="Multi-Island Brazil Route">Multi-Island Brazil Route</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#102A28]"
                    >
                      Trip Notes & Ideal Dates
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your preferred month, group size, and whether you want diving, sailing, or quiet beachfront stays."
                      className="mt-1.5 w-full rounded-sm border border-[#C8DDDD] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#102A28] placeholder:text-[#7E9B9D] focus:border-[#0D9488] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer rounded-sm bg-[#10302E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#174441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#D7E6E6] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-10 text-xs text-[#4B6E70] sm:flex-row sm:items-center lg:px-12">
          <div>
            <p className="font-display text-base text-[#0D2E30]">
              <span className="font-bold">Brazil</span>{' '}
              <span className="font-light">Islands</span>
            </p>
            <p className="mt-1">Curated Brazilian archipelago guides & coastal stays.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#explore"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('explore');
              }}
              className="hover:text-[#0D2E30]"
            >
              Explore
            </a>
            <a
              href="#islands"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('islands');
              }}
              className="hover:text-[#0D2E30]"
            >
              Islands
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('about');
              }}
              className="hover:text-[#0D2E30]"
            >
              About
            </a>
            <button
              type="button"
              onClick={() => {
                onNavigateSection('explore');
                onReplayIntro();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#0D2E30] hover:text-[#0D9488]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

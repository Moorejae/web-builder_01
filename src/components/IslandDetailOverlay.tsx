import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Island } from '../data/islands';
import { HighlightIcon } from './HighlightIcon';

interface IslandDetailOverlayProps {
  island: Island;
  islandIndex: number;
  totalIslands: number;
  onClose: () => void;
  onStepIsland: (delta: number) => void;
  onBookIsland: (island: Island) => void;
}

export function IslandDetailOverlay({
  island,
  islandIndex,
  totalIslands,
  onClose,
  onStepIsland,
  onBookIsland
}: IslandDetailOverlayProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${island.name} island details`}
      data-testid="island-detail-overlay"
      className="animate-detail-expand fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#0E2F33] md:flex-row"
    >
      {/* Full-bleed island backdrop photograph */}
      <div key={island.id} className="animate-detail-expand absolute inset-0">
        <img
          src={island.image}
          alt={island.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle bottom scrim so bottom-right controls always maintain crisp legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082124]/55 via-transparent to-[#082124]/20" />
      </div>

      {/* Left Frosted Translucent Glass Panel (matching Frame 6 of reference) */}
      <aside
        className="animate-sidebar-slide relative z-10 flex h-full w-full flex-col justify-between overflow-y-auto px-7 py-7 backdrop-blur-xl sm:px-9 md:w-[400px] lg:w-[440px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(188, 229, 240, 0.80) 0%, rgba(232, 247, 250, 0.88) 42%, rgba(255, 255, 255, 0.96) 100%)'
        }}
      >
        <div>
          {/* Top navigation row inside sidebar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#10302E]/12 pb-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-wide text-[#10302E] transition-colors hover:text-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Islands</span>
            </button>

            <span className="font-mono text-xs tabular-nums text-[#2A5456]">
              {String(islandIndex + 1).padStart(2, '0')} / {String(totalIslands).padStart(2, '0')}
            </span>
          </div>

          {/* Title & unboxed quiet regional metadata */}
          <div className="mt-7">
            <p className="text-xs font-medium text-[#1C555B]">
              {island.state} <span aria-hidden="true">·</span> {island.region}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D2E30] sm:text-4xl">
              {island.name}
            </h2>
          </div>

          {/* Editorial overview paragraphs */}
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#224447]">
            {island.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Subtle divider before 3x2 highlight icon grid */}
          <div className="my-6 h-px w-full bg-[#10302E]/12" />

          {/* 3x2 Circular Icon Amenities / Highlights Grid (exact reference motif) */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-5">
            {island.highlights.map((item) => (
              <div key={item.id} className="flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#144347]/30 bg-white/65 text-[#10302E]">
                  <HighlightIcon icon={item.icon} className="h-4 w-4" />
                </div>
                <span className="mt-2 text-[11px] leading-tight font-medium text-[#214548]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom rating & mobile CTA row */}
        <div className="mt-8 border-t border-[#10302E]/12 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-[#10302E]">Rating</span>
              <div className="flex items-center gap-0.5 text-[#D97706]" aria-label={`Rated ${island.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < Math.round(island.rating) ? 'fill-[#D97706] text-[#D97706]' : 'text-[#CBD5E1]'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-[#2A5456]">
                {island.rating.toFixed(1)} ({island.reviewCount})
              </span>
            </div>

            <span className="font-mono text-xs tabular-nums text-[#2A5456]">
              From ${island.baseNightlyRate}/night
            </span>
          </div>

          {/* Mobile Book Now action inside panel */}
          <button
            type="button"
            onClick={() => onBookIsland(island)}
            className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#10302E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#174441] md:hidden"
          >
            <span>Book Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Right Full-Bleed Scenic Space with Bottom-Right Controls & Book Now CTA */}
      <div className="relative z-10 hidden flex-1 flex-col justify-between p-8 md:flex lg:p-10">
        {/* Top-right quiet coordinates & best season */}
        <div className="flex justify-end">
          <div className="rounded-sm bg-[#092427]/55 px-4 py-2 text-right text-xs text-white/95 backdrop-blur-md">
            <p className="font-mono tabular-nums">{island.coordinates}</p>
            <p className="mt-0.5 text-white/80">
              {island.bestSeason} <span aria-hidden="true">·</span> {island.accessSummary}
            </p>
          </div>
        </div>

        {/* Bottom-right Island Stepper & Signature Dark Book Now CTA */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onStepIsland(-1)}
              aria-label="Previous island"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm bg-white/88 text-[#10302E] shadow-sm backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onStepIsland(1)}
              aria-label="Next island"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm bg-[#10302E] text-white shadow-sm transition-colors hover:bg-[#174441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onBookIsland(island)}
            className="inline-flex cursor-pointer items-center gap-3 rounded-sm bg-[#10302E] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#174441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Book Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

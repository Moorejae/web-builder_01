import { ArrowUpRight, Star } from 'lucide-react';
import { useState } from 'react';
import { Island } from '../data/islands';
import { CategoryFilter, filterIslandsByCategory, formatCurrency } from '../utils/booking';

interface IslandDirectoryProps {
  islands: Island[];
  onInspectIsland: (island: Island) => void;
  onBookIsland: (island: Island) => void;
}

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Islands' },
  { id: 'diving', label: 'Diving & Reefs' },
  { id: 'rainforest', label: 'Rainforest Trails' },
  { id: 'sailing', label: 'Sailing & Coves' },
  { id: 'sanctuary', label: 'Eco-Sanctuary' }
];

export function IslandDirectory({
  islands,
  onInspectIsland,
  onBookIsland
}: IslandDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const visibleIslands = filterIslandsByCategory(islands, activeFilter);

  return (
    <section
      id="islands"
      aria-labelledby="islands-heading"
      className="mx-auto max-w-[1280px] px-6 py-20 lg:px-12 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#D7E6E6] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#0D9488]">
            Brazilian Archipelago
          </p>
          <h2
            id="islands-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D2E30] text-balance sm:text-4xl"
          >
            Four coastlines, each with its own rhythm
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#426365]">
            Compare ocean visibility, island access, and seasonal trade winds across Brazil’s most
            celebrated islands—then open any island for the full coastal guide.
          </p>
        </div>

        {/* Interactive segmented filter buttons */}
        <div
          role="group"
          aria-label="Filter Brazilian islands by experience"
          className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#E8F1F1] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(option.id)}
                className={`cursor-pointer whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                  isSelected
                    ? 'bg-white text-[#0D2E30] shadow-xs'
                    : 'text-[#3B5C5E] hover:text-[#0D2E30]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Island Cards Grid */}
      <div
        data-testid="island-directory-grid"
        className="mt-12 grid gap-8 md:grid-cols-2"
      >
        {visibleIslands.map((island, idx) => (
          <article
            key={island.id}
            className="group flex flex-col overflow-hidden rounded-sm border border-[#D7E6E6] bg-white transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(16,48,46,0.08)]"
          >
            <div className="relative aspect-16/10 w-full overflow-hidden bg-[#0E363A]">
              <img
                src={island.image}
                alt={island.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                {/* Unboxed quiet metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6E70]">
                  <span>
                    0{idx + 1}. {island.state} <span aria-hidden="true">·</span> {island.bestSeason}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-medium tabular-nums text-[#0D2E30]">
                    <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                    {island.rating.toFixed(1)}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0D2E30]">
                  {island.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3F5F61]">
                  {island.shortDescription}
                </p>

                {/* Clean 2-column factual specs */}
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E6F0F0] pt-4 text-xs">
                  <div>
                    <dt className="text-[#5B7B7D]">Access</dt>
                    <dd className="mt-0.5 font-medium text-[#102A28]">{island.accessSummary}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5B7B7D]">Pousada Stay</dt>
                    <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#102A28]">
                      From {formatCurrency(island.baseNightlyRate)} / night
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E6F0F0] pt-5">
                <button
                  type="button"
                  onClick={() => onInspectIsland(island)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0D2E30] transition-colors hover:text-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  <span>Full Island Guide</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onBookIsland(island)}
                  className="cursor-pointer whitespace-nowrap rounded-sm bg-[#10302E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#174441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                >
                  Book {island.id === 'fernando-de-noronha' ? 'Noronha' : island.name}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

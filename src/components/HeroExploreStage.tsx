import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { HERO_SHORELINE_IMAGE, Island } from '../data/islands';

interface HeroExploreStageProps {
  islands: Island[];
  activeIndex: number;
  introActive: boolean;
  onSelectIndex: (index: number) => void;
  onStepIndex: (delta: number) => void;
  onExpandIsland: (island: Island) => void;
  onBookIsland: (island: Island) => void;
  onReplayIntro: () => void;
}

export function HeroExploreStage({
  islands,
  activeIndex,
  introActive,
  onSelectIndex,
  onStepIndex,
  onExpandIsland,
  onBookIsland,
  onReplayIntro
}: HeroExploreStageProps) {
  const activeIsland = islands[activeIndex] ?? islands[0];

  return (
    <section
      id="explore"
      aria-label="Explore Brazil Islands"
      className="relative flex min-h-[700px] w-full flex-col justify-between overflow-hidden bg-[#0A3B40] lg:h-screen lg:max-h-[1040px]"
    >
      {/* Full-bleed top-down aerial Brazilian shoreline backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={HERO_SHORELINE_IMAGE}
          alt="Top-down aerial view of a palm-lined Brazilian tropical beach with pale sand, rolling white ocean surf, and crystal turquoise water"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />

        {/* Subtle animated ocean surf shimmer hugging the central shoreline */}
        <div
          aria-hidden="true"
          className="animate-shore-wash absolute inset-x-0 top-[44%] h-24 bg-gradient-to-b from-white/0 via-white/25 to-white/0 blur-xl"
        />
        <div
          aria-hidden="true"
          className="animate-shore-wash-secondary absolute inset-x-0 top-[54%] h-32 bg-gradient-to-b from-[#2DD4BF]/0 via-[#2DD4BF]/18 to-[#063236]/0 blur-2xl"
        />

        {/* Measured contrast scrims: clean warm sand above, deep emerald water + soft feathered left-column scrim below */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 36, 39, 0.36) 0%, rgba(255, 255, 255, 0.04) 34%, rgba(7, 46, 50, 0.36) 60%, rgba(5, 34, 38, 0.72) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#062629]/45 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'radial-gradient(ellipse 46% 36% at 24% 62%, rgba(6, 42, 46, 0.56) 0%, rgba(6, 42, 46, 0.24) 55%, rgba(6, 42, 46, 0) 100%)'
          }}
        />
      </div>

      {/* Main Hero Content Grid (fades in smoothly as intro overlay clears) */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pt-24 pb-10 transition-all duration-700 ease-out lg:px-12 lg:pt-28 lg:pb-12 ${
          introActive
            ? 'pointer-events-none translate-y-4 opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Column: Stacked "Explore / Our Islands" + Clean Copy + Single Primary CTA */}
          <div className="lg:col-span-6">
            <h1 className="font-display select-none text-balance">
              <span className="block text-[clamp(3.5rem,6.8vw,5.9rem)] leading-[0.92] font-extrabold tracking-[-0.035em] text-white drop-shadow-[0_4px_18px_rgba(4,28,31,0.7)] lg:text-[#0B2A2D] lg:drop-shadow-[0_2px_16px_rgba(255,255,255,0.68)]">
                Explore
              </span>
              <span className="mt-1 block pl-8 text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.06] font-light tracking-[-0.02em] text-white drop-shadow-[0_4px_18px_rgba(5,32,36,0.72)] sm:pl-16">
                Our Islands
              </span>
            </h1>

            <p className="mt-6 max-w-[430px] text-[15px] leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(4,28,31,0.78)]">
              Diving beside sea turtles in Fernando de Noronha, walking car-free rainforest trails
              on Ilha Grande, and sailing emerald coves along Brazil’s Atlantic coast.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onBookIsland(activeIsland)}
                className="inline-flex cursor-pointer items-center gap-3 rounded-sm bg-[#0D2E30] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#164548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Book Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Hero Column: Floating Split Glass-and-Photo Island Preview Card */}
          <div className="flex flex-col lg:col-span-6 lg:items-end">
            <div className="w-full max-w-[600px]">
              <div key={activeIsland.id} className="animate-card-swap">
                <button
                  type="button"
                  onClick={() => onExpandIsland(activeIsland)}
                  aria-label={`Explore ${activeIsland.name} full guide`}
                  data-testid="hero-island-card"
                  className="group grid w-full cursor-pointer overflow-hidden rounded-sm text-left shadow-[0_24px_60px_rgba(4,28,31,0.42)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:grid-cols-12"
                >
                  {/* Left Half: Frosted Sea-Glass Narrative Panel */}
                  <div
                    className="flex flex-col justify-between p-6 backdrop-blur-xl sm:col-span-5 sm:min-h-[308px] sm:p-7"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(164, 224, 232, 0.84) 0%, rgba(226, 246, 248, 0.90) 46%, rgba(255, 255, 255, 0.95) 100%)'
                    }}
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#155258]">
                        {activeIsland.state} <span aria-hidden="true">·</span>{' '}
                        {activeIsland.rating.toFixed(1)}★
                      </p>
                      <h2 className="font-display mt-2 text-xl leading-snug font-bold tracking-tight text-[#0D2E30] sm:text-2xl">
                        {activeIsland.name}
                      </h2>
                      <p className="mt-3 text-xs leading-relaxed text-[#22474A] sm:text-[13px]">
                        {activeIsland.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#10302E]/12 pt-3.5 text-xs font-semibold text-[#10302E]">
                      <span>Open full view</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Right Half: Crisp Island Scenic Photograph */}
                  <div className="relative min-h-[220px] overflow-hidden bg-[#0E363A] sm:col-span-7 sm:min-h-[308px]">
                    <img
                      src={activeIsland.image}
                      alt={activeIsland.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>
              </div>

              {/* Carousel Controls Row Directly Below Card (matching Frames 3–4) */}
              <div className="mt-4 flex items-center justify-between">
                {/* Pagination Dots */}
                <div className="flex items-center gap-2.5" role="tablist" aria-label="Select featured Brazilian island">
                  {islands.map((island, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={island.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${island.name}`}
                        onClick={() => onSelectIndex(index)}
                        className={`cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'h-2.5 w-7 bg-white'
                            : 'h-2.5 w-2.5 bg-white/45 hover:bg-white/80'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Two-Tone Square Prev / Next Arrow Buttons */}
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => onStepIndex(-1)}
                    aria-label="Previous featured island"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center bg-[#0C292B] text-white transition-colors hover:bg-[#154144] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onStepIndex(1)}
                    aria-label="Next featured island"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center bg-white text-[#0C292B] transition-colors hover:bg-[#E6F4F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Shoreline Footer Strip */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pb-6 text-xs text-white/85 lg:px-12 ${
          introActive ? 'pointer-events-none opacity-0' : 'opacity-100 transition-opacity duration-500'
        }`}
      >
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex cursor-pointer items-center gap-1.5 text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Shore Intro</span>
          </button>
          <span aria-hidden="true" className="hidden text-white/40 sm:inline">
            ·
          </span>
          <span className="hidden font-mono tabular-nums text-white/80 sm:inline">
            {activeIsland.coordinates}
          </span>
        </div>

        <a
          href="#islands"
          className="text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          All 4 Islands ↓
        </a>
      </div>
    </section>
  );
}

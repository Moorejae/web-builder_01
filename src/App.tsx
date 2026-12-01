import { useCallback, useEffect, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { BookingDrawer } from './components/BookingDrawer';
import { HeroExploreStage } from './components/HeroExploreStage';
import { HeroIntroOverlay } from './components/HeroIntroOverlay';
import { IslandDetailOverlay } from './components/IslandDetailOverlay';
import { IslandDirectory } from './components/IslandDirectory';
import { TopNav } from './components/TopNav';
import { Island, ISLANDS } from './data/islands';
import { ConfirmedBooking, stepCarouselIndex } from './utils/booking';

const STORAGE_KEY = 'brazil-islands-bookings-v1';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

function loadSavedBookings(): ConfirmedBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [expandedIslandId, setExpandedIslandId] = useState<string | null>(null);
  const [bookingIslandId, setBookingIslandId] = useState<string | null>(null);
  const [savedBookings, setSavedBookings] = useState<ConfirmedBooking[]>(loadSavedBookings);
  const [isOverHero, setIsOverHero] = useState<boolean>(true);

  const activeIsland = ISLANDS[activeIndex] ?? ISLANDS[0];
  const expandedIndex = expandedIslandId
    ? ISLANDS.findIndex((i) => i.id === expandedIslandId)
    : -1;
  const expandedIsland = expandedIndex >= 0 ? ISLANDS[expandedIndex] : null;

  // Auto-transition from the cinematic "Brazil" shoreline intro to the main Explore view
  useEffect(() => {
    if (!showIntro) return;
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  // Persist confirmed bookings across page reloads
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors in private contexts
    }
  }, [savedBookings]);

  // Adjust top bar surface smoothly as user scrolls past the aerial shoreline hero
  useEffect(() => {
    const handleScroll = () => {
      setIsOverHero(window.scrollY < window.innerHeight * 0.72);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStepIndex = useCallback((delta: number) => {
    setActiveIndex((prev) => stepCarouselIndex(prev, delta, ISLANDS.length));
  }, []);

  const handleStepExpandedIsland = useCallback((delta: number) => {
    setExpandedIslandId((currentId) => {
      const idx = ISLANDS.findIndex((i) => i.id === currentId);
      const nextIdx = stepCarouselIndex(idx < 0 ? 0 : idx, delta, ISLANDS.length);
      setActiveIndex(nextIdx);
      return ISLANDS[nextIdx].id;
    });
  }, []);

  // Keyboard shortcuts for Escape and Left/Right carousel navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        if (bookingIslandId) {
          setBookingIslandId(null);
        } else if (expandedIslandId) {
          setExpandedIslandId(null);
        } else if (showIntro) {
          setShowIntro(false);
        }
        return;
      }

      if (bookingIslandId || showIntro) return;

      if (e.key === 'ArrowRight') {
        if (expandedIslandId) {
          handleStepExpandedIsland(1);
        } else {
          handleStepIndex(1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (expandedIslandId) {
          handleStepExpandedIsland(-1);
        } else {
          handleStepIndex(-1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingIslandId, expandedIslandId, showIntro, handleStepExpandedIsland, handleStepIndex]);

  const handleExpandIsland = (island: Island) => {
    const idx = ISLANDS.findIndex((i) => i.id === island.id);
    if (idx >= 0) setActiveIndex(idx);
    setExpandedIslandId(island.id);
  };

  const handleBookIsland = (island: Island) => {
    setBookingIslandId(island.id);
  };

  const handleNavigateSection = (sectionId: string) => {
    setExpandedIslandId(null);
    setShowIntro(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConfirmBooking = (booking: ConfirmedBooking) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  const handleRemoveBooking = (referenceCode: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.referenceCode !== referenceCode));
  };

  return (
    <div className="min-h-screen bg-[#F6FAFA] text-[#102A28]">
      {!expandedIsland && (
        <TopNav
          isOverHero={isOverHero}
          savedTripsCount={savedBookings.length}
          onOpenBooking={() => setBookingIslandId(activeIsland.id)}
          onNavigateSection={handleNavigateSection}
        />
      )}

      <main>
        <HeroExploreStage
          islands={ISLANDS}
          activeIndex={activeIndex}
          introActive={showIntro}
          onSelectIndex={setActiveIndex}
          onStepIndex={handleStepIndex}
          onExpandIsland={handleExpandIsland}
          onBookIsland={handleBookIsland}
          onReplayIntro={() => setShowIntro(true)}
        />

        <IslandDirectory
          islands={ISLANDS}
          onInspectIsland={handleExpandIsland}
          onBookIsland={handleBookIsland}
        />

        <AboutAndContact
          islands={ISLANDS}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setShowIntro(true);
          }}
          onNavigateSection={handleNavigateSection}
        />
      </main>

      {/* Cinematic Opening Shoreline Reveal ("Brazil" + Gliding Macaws) */}
      <HeroIntroOverlay visible={showIntro} onDismiss={() => setShowIntro(false)} />

      {/* Signature Expanded Full-Screen Island Detail View */}
      {expandedIsland && (
        <IslandDetailOverlay
          island={expandedIsland}
          islandIndex={expandedIndex}
          totalIslands={ISLANDS.length}
          onClose={() => setExpandedIslandId(null)}
          onStepIsland={handleStepExpandedIsland}
          onBookIsland={handleBookIsland}
        />
      )}

      {/* Interactive Trip Booking & Saved Trips Drawer */}
      {bookingIslandId && (
        <BookingDrawer
          islands={ISLANDS}
          initialIslandId={bookingIslandId}
          savedBookings={savedBookings}
          onClose={() => setBookingIslandId(null)}
          onConfirmBooking={handleConfirmBooking}
          onRemoveBooking={handleRemoveBooking}
        />
      )}
    </div>
  );
}

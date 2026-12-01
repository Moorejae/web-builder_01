import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface TopNavProps {
  isOverHero: boolean;
  savedTripsCount: number;
  onOpenBooking: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'explore', label: 'Explore' },
  { id: 'islands', label: 'Islands' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

export function TopNav({
  isOverHero,
  savedTripsCount,
  onOpenBooking,
  onNavigateSection
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        isOverHero
          ? 'bg-gradient-to-b from-[#082426]/65 via-[#082426]/30 to-transparent text-white'
          : 'border-b border-[#D7E6E6] bg-white/92 text-[#102A28] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 lg:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#explore"
          onClick={(e) => handleLinkClick(e, 'explore')}
          className="font-display shrink-0 whitespace-nowrap text-xl tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488]"
        >
          <span className="font-bold">Brazil</span>{' '}
          <span className="font-light opacity-90">Islands</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-200 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] ${
                isOverHero
                  ? 'text-white/95 hover:text-white'
                  : 'text-[#335452] hover:text-[#102A28]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
              isOverHero
                ? 'bg-[#10302E] text-white shadow-sm hover:bg-[#174441]'
                : 'bg-[#10302E] text-white hover:bg-[#174441]'
            }`}
          >
            {savedTripsCount > 0 ? `Book Trip (${savedTripsCount})` : 'Book Trip'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm transition-colors md:hidden ${
              isOverHero
                ? 'text-white hover:bg-white/15'
                : 'text-[#102A28] hover:bg-[#E8F2F2]'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean mobile dropdown menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D7E6E6] bg-white px-6 py-4 text-[#102A28] shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="py-2 text-base font-medium text-[#102A28] hover:text-[#0D9488]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

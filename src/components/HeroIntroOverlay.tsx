import { FlyingMacaws } from './FlyingMacaws';

interface HeroIntroOverlayProps {
  visible: boolean;
  onDismiss: () => void;
}

export function HeroIntroOverlay({ visible, onDismiss }: HeroIntroOverlayProps) {
  return (
    <div
      onClick={onDismiss}
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ease-out ${
        visible ? 'cursor-pointer opacity-100' : 'pointer-events-none opacity-0'
      }`}
      data-testid="hero-intro-overlay"
    >
      {/* Animated flying Brazilian macaws gliding across the shoreline */}
      <FlyingMacaws active={visible} />

      {/* Giant "Brazil" wordmark seated on the sandy shoreline just like the reference */}
      <div
        className={`animate-intro-rise relative z-10 flex flex-col items-center px-6 text-center select-none transition-transform duration-700 ${
          visible ? 'translate-y-0 scale-100' : '-translate-y-6 scale-105'
        }`}
      >
        <div className="relative">
          <span
            className="font-display block text-[clamp(4.75rem,13vw,10.75rem)] leading-none font-extrabold tracking-[-0.03em] text-white drop-shadow-[0_12px_34px_rgba(8,42,46,0.38)]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.48) 92%, rgba(0,0,0,0.22) 100%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.48) 92%, rgba(0,0,0,0.22) 100%)'
            }}
          >
            Brazil
          </span>

          {/* Translucent animated seafoam veil kissing the lower base of "Brazil" */}
          <div
            aria-hidden="true"
            className="animate-shore-wash pointer-events-none absolute -right-12 -bottom-4 -left-12 h-14 rounded-full bg-gradient-to-t from-white/75 via-white/35 to-transparent blur-md"
          />
        </div>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="mt-10 cursor-pointer rounded-sm border border-white/50 bg-[#0A292B]/50 px-5 py-2.5 text-xs font-medium tracking-wider text-white backdrop-blur-md transition-colors hover:bg-[#0A292B]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Explore Our Islands
        </button>
      </div>
    </div>
  );
}

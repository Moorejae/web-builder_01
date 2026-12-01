export function FlyingMacaws({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* Large Blue-and-Gold Macaw (Arara-canindé) gliding top-right */}
      <div className="animate-macaw-large absolute top-[22%] left-0 w-44 sm:w-56 drop-shadow-[0_24px_18px_rgba(6,36,42,0.42)]">
        <svg viewBox="0 0 240 180" fill="none" className="h-auto w-full">
          <g className="animate-wing-beat">
            {/* Upper wing - royal blue & turquoise */}
            <path
              d="M112 84 C124 44, 154 14, 184 8 C176 34, 168 58, 152 80 C138 86, 124 88, 112 84 Z"
              fill="#1D4ED8"
            />
            <path
              d="M118 82 C132 52, 154 28, 174 20 C166 44, 158 62, 144 79 Z"
              fill="#0284C7"
            />
            <path
              d="M120 82 C132 62, 144 48, 156 42 C150 58, 144 70, 134 80 Z"
              fill="#FACC15"
            />
            {/* Lower wing - cobalt & gold underwing */}
            <path
              d="M114 96 C128 128, 156 158, 192 170 C180 144, 168 122, 150 100 C138 94, 124 92, 114 96 Z"
              fill="#1E40AF"
            />
            <path
              d="M120 96 C134 122, 154 144, 176 156 C166 134, 156 116, 142 99 Z"
              fill="#0EA5E9"
            />
            <path
              d="M122 95 C132 110, 142 122, 154 130 C148 115, 142 104, 132 96 Z"
              fill="#FDE047"
            />
          </g>
          {/* Long tapered tail feathers */}
          <path
            d="M118 88 L22 92 L116 95 Z"
            fill="#1D4ED8"
          />
          <path
            d="M116 90 L38 96 L116 94 Z"
            fill="#38BDF8"
          />
          {/* Body & golden chest */}
          <ellipse cx="136" cy="90" rx="28" ry="11" fill="#FACC15" />
          <path
            d="M112 87 C124 81, 144 80, 160 86 C148 92, 128 93, 112 87 Z"
            fill="#0284C7"
          />
          {/* Head & curved macaw beak */}
          <circle cx="164" cy="89" r="9.5" fill="#16A34A" />
          <circle cx="166" cy="89" r="5" fill="#F8FAFC" />
          <circle cx="167" cy="88.5" r="1.5" fill="#0F172A" />
          <path
            d="M172 86 C181 86, 185 90, 182 95 C179 93, 175 93, 171 92 Z"
            fill="#1E293B"
          />
        </svg>
      </div>

      {/* Second Scarlet & Emerald Macaw gliding slightly lower */}
      <div className="animate-macaw-small absolute top-[46%] left-0 w-32 sm:w-40 drop-shadow-[0_18px_14px_rgba(6,36,42,0.36)]">
        <svg viewBox="0 0 240 180" fill="none" className="h-auto w-full">
          <g className="animate-wing-beat">
            <path
              d="M112 84 C124 44, 154 14, 184 8 C176 34, 168 58, 152 80 C138 86, 124 88, 112 84 Z"
              fill="#15803D"
            />
            <path
              d="M118 82 C132 52, 154 28, 174 20 C166 44, 158 62, 144 79 Z"
              fill="#22C55E"
            />
            <path
              d="M120 82 C132 62, 144 48, 156 42 C150 58, 144 70, 134 80 Z"
              fill="#DC2626"
            />
            <path
              d="M114 96 C128 128, 156 158, 192 170 C180 144, 168 122, 150 100 C138 94, 124 92, 114 96 Z"
              fill="#166534"
            />
            <path
              d="M120 96 C134 122, 154 144, 176 156 C166 134, 156 116, 142 99 Z"
              fill="#4ADE80"
            />
            <path
              d="M122 95 C132 110, 142 122, 154 130 C148 115, 142 104, 132 96 Z"
              fill="#EF4444"
            />
          </g>
          <path d="M118 88 L26 92 L116 95 Z" fill="#15803D" />
          <path d="M116 90 L44 95 L116 94 Z" fill="#EF4444" />
          <ellipse cx="136" cy="90" rx="26" ry="10.5" fill="#DC2626" />
          <circle cx="163" cy="89" r="9" fill="#EF4444" />
          <circle cx="165" cy="89" r="4.5" fill="#FFFBEB" />
          <circle cx="166" cy="88.5" r="1.4" fill="#0F172A" />
          <path
            d="M171 86 C180 86, 184 90, 181 95 C178 93, 174 93, 170 92 Z"
            fill="#FDE68A"
          />
        </svg>
      </div>
    </div>
  );
}

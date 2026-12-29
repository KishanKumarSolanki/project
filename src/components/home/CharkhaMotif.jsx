/**
 * Vector illustration of the traditional Dori Taaga spinning charkha motif
 * (extracted from the brand emblem without text), designed for subtle background watermarks.
 */
export function CharkhaMotif({ className = '', ariaHidden = true }) {
  const spokeAngles = Array.from({ length: 10 }, (_, idx) => idx * 36)

  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
      className={className}
    >
      {/* Spun cotton yarn threads connecting the drive wheel to the spindle */}
      <g stroke="currentColor" strokeLinecap="round" opacity="0.58">
        <line x1="128" y1="26" x2="294" y2="128" strokeWidth="1.25" />
        <line x1="128" y1="168" x2="294" y2="144" strokeWidth="1.25" />
        <line x1="176" y1="44" x2="294" y2="92" strokeWidth="1.05" strokeDasharray="3 3" />
      </g>

      {/* Main 10-spoke wooden wheel */}
      <g transform="translate(128, 97)">
        {/* Outer double rim */}
        <circle r="72" stroke="currentColor" strokeWidth="5.2" />
        <circle r="63.5" stroke="currentColor" strokeWidth="2.2" opacity="0.88" />

        {/* 10 radial spokes + outer rim pegs */}
        {spokeAngles.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            {/* Spoke */}
            <path
              d="M -2.2 -13 L 2.2 -13 L 1.4 -63.5 L -1.4 -63.5 Z"
              fill="currentColor"
              opacity="0.92"
            />
            {/* Flared wooden rim peg / knob */}
            <path
              d="M -3.2 -72 L 3.2 -72 L 4.6 -81 L -4.6 -81 Z"
              fill="currentColor"
              opacity="0.95"
            />
          </g>
        ))}

        {/* Wooden hub rings */}
        <circle r="15" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="3.2" />
        <circle r="8.5" stroke="currentColor" strokeWidth="2.2" />
        <circle r="3.6" fill="currentColor" />
      </g>

      {/* Vertical wheel axle post & base collar */}
      <g fill="currentColor">
        <rect x="122" y="106" width="12" height="76" rx="2" opacity="0.88" />
        <rect x="118" y="114" width="20" height="5" rx="2" />
        <rect x="116" y="168" width="24" height="7" rx="2" />
        <path d="M 111 182 L 145 182 L 141 174 L 115 174 Z" opacity="0.9" />
        {/* Side support diagonal strut */}
        <path d="M 96 182 L 122 146 L 122 158 L 105 182 Z" opacity="0.72" />
      </g>

      {/* Right-side turned spindle pillar & pulley assembly */}
      <g fill="currentColor">
        {/* Lower pedestal block */}
        <rect x="282" y="166" width="24" height="16" rx="2" opacity="0.88" />
        <rect x="287" y="142" width="14" height="26" rx="2" opacity="0.85" />
        <rect x="284" y="150" width="20" height="4.5" rx="2" />
        {/* Pulley wheel */}
        <circle cx="294" cy="136" r="10.5" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="294" cy="136" r="3" />
        {/* Upper neck & spindle needle */}
        <rect x="289" y="110" width="10" height="16" rx="2" opacity="0.85" />
        <rect x="286" y="116" width="16" height="4" rx="2" />
        <path d="M 292.4 110 L 295.6 110 L 294 84 Z" />
      </g>

      {/* Horizontal stepped wooden base frame */}
      <g fill="currentColor">
        {/* Upper deck beam */}
        <rect x="36" y="182" width="286" height="10.5" rx="2.5" opacity="0.94" />
        {/* Left & right base feet / plinths */}
        <rect x="26" y="192.5" width="308" height="12.5" rx="3" opacity="0.84" />
        {/* Carved bevel line accent */}
        <rect x="44" y="186" width="270" height="2" rx="1" fill="#fffaf0" opacity="0.28" />
        {/* End finials */}
        <rect x="22" y="187" width="8" height="16" rx="2" opacity="0.78" />
        <rect x="330" y="187" width="8" height="16" rx="2" opacity="0.78" />
      </g>
    </svg>
  )
}

export function CharkhaDivider({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-5xl items-center gap-4 text-[#b88a3e] ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#b88a3e]/55 to-[#b88a3e]/80" />
      <span className="flex h-10 w-14 items-center justify-center rounded-full border border-[#dfd2b6] bg-[#fffdf7] px-2 shadow-xs">
        <CharkhaMotif className="h-6 w-10 text-[#85642e]" />
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#b88a3e]/55 to-[#b88a3e]/80" />
    </div>
  )
}

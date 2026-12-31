interface AgoraLogoProps {
  className?: string;
}

export function AgoraLogo({ className = 'h-8 w-8' }: AgoraLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logotipo de Ágora"
      className={className}
    >
      {/* Classical bronze pediment (frontón) */}
      <path
        d="M3.5 11.5L18 3.5L32.5 11.5H3.5Z"
        className="stroke-bronze dark:stroke-bronze-light"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 10.2L18 6.1L25.5 10.2H10.5Z"
        className="fill-bronze/25 stroke-bronze dark:fill-bronze-light/25 dark:stroke-bronze-light"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Entablature / Architrave */}
      <rect x="4.5" y="12.6" width="27" height="2.1" rx="0.4" fill="currentColor" />

      {/* Column 1 (Left) */}
      <rect x="6.6" y="15.2" width="5.2" height="1.4" rx="0.3" fill="currentColor" />
      <rect x="7.5" y="16.8" width="3.4" height="10.8" fill="currentColor" />
      <line
        x1="9.2"
        y1="17.6"
        x2="9.2"
        y2="26.8"
        className="stroke-ivory dark:stroke-charcoal"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <rect x="6.6" y="27.8" width="5.2" height="1.4" rx="0.3" fill="currentColor" />

      {/* Column 2 (Center) */}
      <rect x="15.4" y="15.2" width="5.2" height="1.4" rx="0.3" fill="currentColor" />
      <rect x="16.3" y="16.8" width="3.4" height="10.8" fill="currentColor" />
      <line
        x1="18"
        y1="17.6"
        x2="18"
        y2="26.8"
        className="stroke-ivory dark:stroke-charcoal"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <rect x="15.4" y="27.8" width="5.2" height="1.4" rx="0.3" fill="currentColor" />

      {/* Column 3 (Right) */}
      <rect x="24.2" y="15.2" width="5.2" height="1.4" rx="0.3" fill="currentColor" />
      <rect x="25.1" y="16.8" width="3.4" height="10.8" fill="currentColor" />
      <line
        x1="26.8"
        y1="17.6"
        x2="26.8"
        y2="26.8"
        className="stroke-ivory dark:stroke-charcoal"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <rect x="24.2" y="27.8" width="5.2" height="1.4" rx="0.3" fill="currentColor" />

      {/* Two-step Stylobate Base */}
      <rect x="4.5" y="29.8" width="27" height="1.7" rx="0.35" fill="currentColor" />
      <rect x="2.5" y="32.1" width="31" height="1.9" rx="0.4" fill="currentColor" />
    </svg>
  );
}

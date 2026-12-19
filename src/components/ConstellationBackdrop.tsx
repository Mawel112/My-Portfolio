export function ConstellationBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-40 ${className}`}
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g stroke="rgba(20, 184, 166, 0.2)" strokeWidth="1">
        <path d="M120 140 L260 90 L380 185 L220 260 Z" />
        <path d="M260 90 L470 70 L380 185" />
        <path d="M980 110 L1140 80 L1260 190 L1080 240 Z" />
        <path d="M1140 80 L1320 120 L1260 190" />
        <path d="M90 520 L230 460 L340 590 L150 640 Z" />
        <path d="M1060 510 L1220 450 L1350 560 L1160 630 Z" />
        <path d="M720 150 L850 110 L910 210" stroke="rgba(139, 92, 246, 0.16)" />
        <path d="M560 560 L710 520 L820 620" stroke="rgba(139, 92, 246, 0.16)" />
      </g>
      <g fill="rgba(45, 212, 191, 0.55)">
        <circle cx="120" cy="140" r="2.5" />
        <circle cx="260" cy="90" r="2" />
        <circle cx="380" cy="185" r="2.5" />
        <circle cx="220" cy="260" r="2" />
        <circle cx="470" cy="70" r="2" />
        <circle cx="980" cy="110" r="2" />
        <circle cx="1140" cy="80" r="2.5" />
        <circle cx="1260" cy="190" r="2" />
        <circle cx="1080" cy="240" r="2.5" />
        <circle cx="1320" cy="120" r="2" />
        <circle cx="90" cy="520" r="2" />
        <circle cx="230" cy="460" r="2.5" />
        <circle cx="340" cy="590" r="2" />
        <circle cx="150" cy="640" r="2.5" />
        <circle cx="1060" cy="510" r="2.5" />
        <circle cx="1220" cy="450" r="2" />
        <circle cx="1350" cy="560" r="2.5" />
        <circle cx="1160" cy="630" r="2" />
      </g>
      <g fill="rgba(167, 139, 250, 0.45)">
        <circle cx="720" cy="150" r="2" />
        <circle cx="850" cy="110" r="2" />
        <circle cx="910" cy="210" r="2.5" />
        <circle cx="560" cy="560" r="2" />
        <circle cx="710" cy="520" r="2.5" />
        <circle cx="820" cy="620" r="2" />
      </g>
    </svg>
  );
}

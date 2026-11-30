import Link from 'next/link';

export function Logo({ className = 'h-10' }: { className?: string }) {
  return (
    <Link href="/" aria-label="Elektro Fehérvár főoldal" className="inline-flex items-center">
      <svg
        className={className}
        viewBox="0 0 260 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Elektro Fehérvár logó"
      >
        {/* Geometric emblem with lightning and city silhouette */}
        <g>
          <rect x="1.5" y="1.5" width="45" height="45" rx="4" stroke="#F5D90A" strokeWidth="3" />
          {/* city skyline */}
          <path d="M7 40 h4 v-9 h4 v9 h5 v-14 h4 v14 h5 v-18 h4 v18 h5 v-11 h4 v11" fill="#F5D90A" opacity="0.35" />
          {/* lightning bolt */}
          <path d="M28 5 L16 26 h7 l-3 15 L34 19 h-7 l4 -14 z" fill="#F5D90A" />
        </g>
        <text
          x="56"
          y="31"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="0.5"
        >
          <tspan fill="#FFFFFF">ELEKTRO</tspan>
          <tspan fill="#F5D90A"> FEHÉRVÁR</tspan>
        </text>
      </svg>
    </Link>
  );
}

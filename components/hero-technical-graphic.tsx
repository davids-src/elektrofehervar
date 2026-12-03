export function HeroTechnicalGraphic() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-brand-divider bg-brand-navy2 p-4 sm:p-6">
      <svg
        viewBox="0 0 560 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Lakossági villamos hálózat és elosztószekrény műszaki rajza"
        className="h-auto w-full"
      >
        <defs>
          <pattern id="ef-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" stroke="#26364C" strokeWidth="0.75" strokeOpacity="0.45" />
          </pattern>
        </defs>

        <rect width="560" height="400" rx="10" fill="#0B1424" />
        <rect width="560" height="400" rx="10" fill="url(#ef-grid)" />

        {/* Architectural residential floor outline */}
        <rect
          x="36"
          y="36"
          width="488"
          height="328"
          rx="8"
          fill="#111E30"
          fillOpacity="0.75"
          stroke="#26364C"
          strokeWidth="1.5"
        />

        {/* Room partitions */}
        <path
          d="M 220 36 V 230 M 36 230 H 524 M 360 36 V 364"
          stroke="#26364C"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {/* Distribution board (Elosztószekrény) */}
        <g transform="translate(58, 62)">
          <rect
            x="0"
            y="0"
            width="136"
            height="144"
            rx="8"
            fill="#16243A"
            stroke="#E7B800"
            strokeWidth="1.75"
          />
          <rect x="12" y="14" width="112" height="16" rx="3" fill="#0B1424" stroke="#26364C" />
          <circle cx="24" cy="22" r="3" fill="#E7B800" />
          <rect x="34" y="19" width="54" height="6" rx="2" fill="#AAB5C5" fillOpacity="0.45" />

          {/* DIN rail row 1 - FI-relé + kismegszakítók */}
          <rect x="12" y="44" width="112" height="38" rx="4" fill="#0B1424" stroke="#26364C" />
          <rect x="18" y="50" width="22" height="26" rx="2" fill="#16243A" stroke="#E7B800" strokeWidth="1.2" />
          <rect x="23" y="57" width="12" height="6" rx="1" fill="#E7B800" />
          <rect x="46" y="50" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="49" y="57" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="64" y="50" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="67" y="57" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="82" y="50" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="85" y="57" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="100" y="50" width="18" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="104" y="57" width="10" height="5" rx="1" fill="#AAB5C5" fillOpacity="0.5" />

          {/* DIN rail row 2 */}
          <rect x="12" y="92" width="112" height="38" rx="4" fill="#0B1424" stroke="#26364C" />
          <rect x="18" y="98" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="21" y="105" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="36" y="98" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="39" y="105" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="54" y="98" width="14" height="26" rx="2" fill="#16243A" stroke="#AAB5C5" strokeOpacity="0.6" />
          <rect x="57" y="105" width="8" height="5" rx="1" fill="#E7B800" />
          <rect x="72" y="98" width="46" height="26" rx="2" fill="#16243A" stroke="#26364C" />
        </g>

        {/* Circuit lines from distribution board */}
        <path
          d="M 194 96 H 290 V 88 H 442"
          stroke="#E7B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 194 134 H 264 V 168 H 472"
          stroke="#AAB5C5"
          strokeOpacity="0.65"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 126 206 V 292 H 316"
          stroke="#E7B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 152 206 V 326 H 460 V 290"
          stroke="#AAB5C5"
          strokeOpacity="0.55"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Lighting symbol (top center) */}
        <g transform="translate(290, 88)">
          <circle cx="0" cy="0" r="16" fill="#16243A" stroke="#E7B800" strokeWidth="1.75" />
          <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#E7B800" strokeWidth="1.75" strokeLinecap="round" />
        </g>

        {/* Appliance circuit node (top right) */}
        <g transform="translate(442, 88)">
          <rect x="-20" y="-20" width="40" height="40" rx="8" fill="#16243A" stroke="#E7B800" strokeWidth="1.75" />
          <path d="M -8 -6 V 6 M 8 -6 V 6 M -10 10 H 10" stroke="#F5F7FA" strokeWidth="1.75" strokeLinecap="round" />
        </g>

        {/* Socket symbol (middle right) */}
        <g transform="translate(472, 168)">
          <circle cx="0" cy="0" r="15" fill="#16243A" stroke="#AAB5C5" strokeWidth="1.5" />
          <circle cx="-5" cy="0" r="2" fill="#E7B800" />
          <circle cx="5" cy="0" r="2" fill="#E7B800" />
        </g>

        {/* Switch & circuit node (bottom center) */}
        <g transform="translate(316, 292)">
          <circle cx="0" cy="0" r="16" fill="#16243A" stroke="#E7B800" strokeWidth="1.75" />
          <path d="M -5 5 L 6 -6 M 6 -6 V -1 M 6 -6 H 1" stroke="#F5F7FA" strokeWidth="1.75" strokeLinecap="round" />
        </g>

        {/* Socket symbol (bottom right) */}
        <g transform="translate(460, 290)">
          <rect x="-18" y="-18" width="36" height="36" rx="8" fill="#16243A" stroke="#AAB5C5" strokeWidth="1.5" />
          <circle cx="-5" cy="0" r="2.2" fill="#E7B800" />
          <circle cx="5" cy="0" r="2.2" fill="#E7B800" />
        </g>

        {/* Technical labels */}
        <text x="58" y="346" fill="#AAB5C5" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="500">
          Elosztó • Áramkörök • Szerelvények
        </text>
      </svg>
    </div>
  );
}

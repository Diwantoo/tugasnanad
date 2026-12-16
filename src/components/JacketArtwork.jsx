import { useId } from 'react';

// Faithful MOVA-01 windbreaker geometry matching the real product photos:
// wide rounded hood + funnel collar, relaxed drop-shoulder sleeves,
// gathered elastic ribbed wrist cuffs, boxy torso & flat hem.
const MOVA_SHELL_PATH =
  'M 150 66 Q 210 54 270 66 L 284 96 C 316 106 340 120 350 144 C 368 206 382 292 384 368 L 376 386 L 340 386 L 334 366 C 328 308 318 248 308 200 L 306 404 Q 210 412 114 404 L 112 200 C 102 248 92 308 86 366 L 80 386 L 44 386 L 36 368 C 38 292 52 206 70 144 C 80 120 104 106 136 96 Z';

const MOVA_HOOD_OUTER =
  'M 148 76 C 142 36 172 24 210 24 C 248 24 278 36 272 76 C 254 90 166 90 148 76 Z';

const MOVA_HOOD_INNER =
  'M 164 68 C 168 42 186 36 210 36 C 234 36 252 42 256 68 C 238 78 182 78 164 68 Z';

const MOVA_COLLAR_PATH =
  'M 162 66 Q 210 78 258 66 L 268 106 Q 210 118 152 106 Z';

const MOVA_TORSO_INNER =
  'M 142 104 L 278 104 L 296 394 Q 210 402 124 394 Z';

const MOVA_CORE_PATH =
  'M 144 96 L 276 96 C 306 106 330 120 338 144 C 354 202 366 284 368 358 L 344 360 C 334 300 322 240 308 196 L 302 396 Q 210 404 118 396 L 112 196 C 98 240 86 300 76 360 L 52 358 C 54 284 66 202 82 144 C 90 120 114 106 144 96 Z';

function MovaDrawstringBag({ uid, palette, accent, logoColor, isHighlighted }) {
  const base = palette?.base || '#18191e';
  const highlight = palette?.highlight || '#333642';
  const deep = palette?.deep || '#0b0c10';

  return (
    <g transform="translate(110, 122)">
      <defs>
        <linearGradient id={`bag-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="55%" stopColor={base} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>

      {/* Twin Black Shoulder Straps */}
      <path
        d="M 48 64 C 48 16 64 4 74 4 C 82 4 88 20 92 48"
        fill="none"
        stroke="#181615"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 152 64 C 152 16 136 4 126 4 C 118 4 112 20 108 48"
        fill="none"
        stroke="#181615"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Cinched Top Ruffle Opening */}
      <path
        d="M 64 48 Q 74 36 86 48 Q 100 35 114 48 Q 126 36 136 48 L 142 74 L 58 74 Z"
        fill={deep}
        stroke="rgba(28, 24, 20, 0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M 56 74 Q 100 84 144 74"
        fill="none"
        stroke="#181615"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Main Bag Body */}
      <path
        d="M 56 74 C 36 120 26 184 26 240 C 26 254 36 262 50 262 L 150 262 C 164 262 174 254 174 240 C 174 184 164 120 144 74 Q 100 84 56 74 Z"
        fill={`url(#bag-${uid})`}
        stroke={isHighlighted ? accent : 'rgba(28, 24, 20, 0.25)'}
        strokeWidth={isHighlighted ? 2.2 : 1.4}
      />

      {/* Subtle vertical drawstring folds */}
      <path
        d="M 80 82 Q 74 122 72 146 M 100 84 L 100 148 M 120 82 Q 126 122 128 146"
        fill="none"
        stroke="rgba(28, 24, 20, 0.14)"
        strokeWidth="1.4"
      />

      {/* Centered MOVA Logo */}
      <text
        x="100"
        y="168"
        textAnchor="middle"
        fill={logoColor}
        fontSize="16"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        letterSpacing="1.6"
      >
        MOVA
      </text>

      {/* Lower Horizontal Matte-Black Front Zip Pocket */}
      <path
        d="M 42 198 L 158 198"
        stroke="#181615"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <rect x="44" y="195" width="12" height="6" rx="2" fill="#181615" />
      <circle cx="48" cy="204" r="3.2" fill="#181615" />
      <path
        d="M 42 206 L 158 206"
        stroke="rgba(28, 24, 20, 0.16)"
        strokeWidth="1.2"
      />
    </g>
  );
}

function MovaHardwareOverlay({ palette, accent, logoColor, isHighlighted = false }) {
  return (
    <g>
      {/* Full-length matte-black front center zipper */}
      <line
        x1="210"
        y1="72"
        x2="210"
        y2="404"
        stroke="#181615"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="210"
        y1="76"
        x2="210"
        y2="402"
        stroke="rgba(255, 255, 255, 0.16)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      {/* Matte-black zipper slider pull at collar */}
      <rect x="206" y="75" width="8" height="14" rx="2.5" fill="#181615" stroke={isHighlighted ? accent : 'rgba(255,255,255,0.22)'} strokeWidth="0.9" />

      {/* Left & Right Hood Cord-Lock Stoppers + Hanging Drawstrings */}
      {/* Left cord-lock */}
      <circle cx="176" cy="76" r="5" fill="#181615" />
      <path d="M 176 81 C 175 94 173 106 171 116" fill="none" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="167.5" y="113" width="7" height="11" rx="3.5" fill="#181615" />

      {/* Right cord-lock */}
      <circle cx="244" cy="76" r="5" fill="#181615" />
      <path d="M 244 81 C 245 94 247 106 249 116" fill="none" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="245.5" y="113" width="7" height="11" rx="3.5" fill="#181615" />

      {/* Minimalist MOVA Logo on Left Chest (viewer's right, above y=242 yoke) */}
      <text
        x="258"
        y="196"
        textAnchor="middle"
        fill={logoColor}
        fontSize="12.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        letterSpacing="1.2"
      >
        MOVA
      </text>

      {/* Two Angled Lower Side-Entry Matte-Black Zip Pockets (below y=242 seam) */}
      <path d="M 122 292 L 108 366" stroke="#181615" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="121" cy="298" r="2.8" fill="#181615" />

      <path d="M 298 292 L 312 366" stroke="#181615" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="299" cy="298" r="2.8" fill="#181615" />

      {/* Elastic Ribbed Cuff Highlight Rings */}
      <rect
        x="38"
        y="367"
        width="46"
        height="19"
        rx="6"
        fill="none"
        stroke={isHighlighted ? accent : palette?.deep || '#181615'}
        strokeOpacity={isHighlighted ? 0.9 : 0.35}
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <rect
        x="336"
        y="367"
        width="46"
        height="19"
        rx="6"
        fill="none"
        stroke={isHighlighted ? accent : palette?.deep || '#181615'}
        strokeOpacity={isHighlighted ? 0.9 : 0.35}
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
    </g>
  );
}

export function JacketLayerSVG({ layerId, palette, isHighlighted = false }) {
  const uid = useId().replace(/:/g, '');
  const accent = palette?.accent || '#9a5d32';
  const base = palette?.base || '#18191e';
  const mid = palette?.mid || '#252730';
  const highlight = palette?.highlight || '#333642';
  const deep = palette?.deep || '#0b0c10';
  const logoColor = palette?.logoColor || '#f4f5f7';

  // Layer 1: Packable Backframe + Exact Matching MOVA Drawstring Bag
  if (layerId === 1) {
    return (
      <svg viewBox="0 0 420 460" width="100%" height="100%" aria-hidden="true">
        <path
          d={MOVA_HOOD_OUTER}
          fill="rgba(28, 24, 20, 0.04)"
          stroke="rgba(28, 24, 20, 0.22)"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        <path
          d={MOVA_SHELL_PATH}
          fill="rgba(28, 24, 20, 0.04)"
          stroke={isHighlighted ? accent : 'rgba(28, 24, 20, 0.25)'}
          strokeWidth={isHighlighted ? 2 : 1.3}
          strokeDasharray="5 4"
        />
        {/* Ultrasonic Seam-Tape Back Panel Reference */}
        <path
          d="M 114 242 L 306 242 M 150 96 L 136 404 M 270 96 L 284 404"
          fill="none"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <MovaDrawstringBag
          uid={uid}
          palette={palette}
          accent={accent}
          logoColor={logoColor}
          isHighlighted={isHighlighted}
        />
      </svg>
    );
  }

  // Layer 2: AirFlow Micro-Mesh Lining + Horizontal Storm-Flap Vent Channel
  if (layerId === 2) {
    return (
      <svg viewBox="0 0 420 460" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={`hex-${uid}`} width="14" height="12" patternUnits="userSpaceOnUse">
            <path
              d="M 3.5 0 L 10.5 0 L 14 6 L 10.5 12 L 3.5 12 L 0 6 Z"
              fill="none"
              stroke="rgba(56, 189, 248, 0.42)"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <path
          d={MOVA_HOOD_INNER}
          fill="#15202e"
          stroke={isHighlighted ? accent : 'rgba(56, 189, 248, 0.55)'}
          strokeWidth="1.4"
        />
        <path
          d={MOVA_TORSO_INNER}
          fill="#15202e"
          stroke={isHighlighted ? accent : 'rgba(56, 189, 248, 0.55)'}
          strokeWidth={isHighlighted ? 2.2 : 1.5}
        />
        <path d={MOVA_TORSO_INNER} fill={`url(#hex-${uid})`} />

        {/* Horizontal Airflow Vent Channel matching the y=242 storm flap */}
        <rect
          x="128"
          y="228"
          width="164"
          height="26"
          rx="13"
          fill="rgba(56, 189, 248, 0.14)"
          stroke="#38bdf8"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <text
          x="210"
          y="244"
          textAnchor="middle"
          fill="#bae6fd"
          fontSize="9.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          STORM-FLAP AIRFLOW VENT
        </text>
      </svg>
    );
  }

  // Layer 3: AeroTherm Wind-Block Core Membrane
  if (layerId === 3) {
    return (
      <svg viewBox="0 0 420 460" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={`therm-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#334155" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0.94" />
          </linearGradient>
        </defs>
        <path
          d={MOVA_HOOD_INNER}
          fill="#334155"
          stroke={isHighlighted ? accent : 'rgba(217, 119, 6, 0.5)'}
          strokeWidth="1.3"
        />
        <path
          d={MOVA_CORE_PATH}
          fill={`url(#therm-${uid})`}
          stroke={isHighlighted ? accent : 'rgba(217, 119, 6, 0.55)'}
          strokeWidth={isHighlighted ? 2.2 : 1.5}
        />
        {/* Core Seam Lines aligned with horizontal yoke */}
        <path
          d="M 122 242 L 298 242 M 130 164 Q 210 172 290 164 M 126 324 Q 210 332 294 324"
          fill="none"
          stroke="rgba(251, 191, 36, 0.42)"
          strokeWidth="1.4"
        />
        <rect
          x="146"
          y="194"
          width="128"
          height="24"
          rx="12"
          fill="rgba(28, 24, 20, 0.72)"
          stroke="rgba(251, 191, 36, 0.6)"
        />
        <text
          x="210"
          y="210"
          textAnchor="middle"
          fill="#fde68a"
          fontSize="9"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          WIND-BLOCK CORE
        </text>
      </svg>
    );
  }

  // Layer 4: Exact HydroShield Matte Outer Shell (hood, collar, yoke, elastic cuffs)
  if (layerId === 4) {
    return (
      <svg viewBox="0 0 420 460" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={`shell-${uid}`} x1="0.12" y1="0" x2="0.88" y2="1">
            <stop offset="0%" stopColor={highlight} />
            <stop offset="50%" stopColor={base} />
            <stop offset="100%" stopColor={deep} />
          </linearGradient>
          <linearGradient id={`hood-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={highlight} />
            <stop offset="100%" stopColor={mid} />
          </linearGradient>
        </defs>

        {/* Structured Storm Hood */}
        <path
          d={MOVA_HOOD_OUTER}
          fill={`url(#hood-${uid})`}
          stroke={isHighlighted ? accent : 'rgba(28, 24, 20, 0.24)'}
          strokeWidth={isHighlighted ? 2.2 : 1.2}
        />
        <path d={MOVA_HOOD_INNER} fill={deep} opacity="0.28" />

        {/* Main Windbreaker Shell */}
        <path
          d={MOVA_SHELL_PATH}
          fill={`url(#shell-${uid})`}
          stroke={isHighlighted ? accent : 'rgba(28, 24, 20, 0.24)'}
          strokeWidth={isHighlighted ? 2.4 : 1.3}
        />

        {/* High Funnel Collar */}
        <path
          d={MOVA_COLLAR_PATH}
          fill={mid}
          stroke="rgba(28, 24, 20, 0.2)"
          strokeWidth="1.1"
        />

        {/* Signature Horizontal Mid-Chest Storm-Flap Yoke Seam */}
        <path
          d="M 113 242 L 307 242"
          fill="none"
          stroke={deep}
          strokeOpacity="0.48"
          strokeWidth="2.2"
        />
        <path
          d="M 113 244.5 L 307 244.5"
          fill="none"
          stroke={highlight}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />

        {/* Soft Drop-Shoulder & Sleeve Crease Shading */}
        <path
          d="M 118 118 L 112 200 M 302 118 L 308 200 M 72 246 Q 82 292 78 352 M 348 246 Q 338 292 342 352"
          fill="none"
          stroke={deep}
          strokeOpacity="0.22"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Gathered Elastic Ribbed Cuffs (Left & Right Wrists) */}
        <path
          d="M 38 367 L 84 367 L 80 386 L 44 386 Z"
          fill={mid}
          stroke="rgba(28, 24, 20, 0.22)"
          strokeWidth="1"
        />
        {[46, 54, 62, 70, 77].map((x) => (
          <line key={`lc-${x}`} x1={x} y1="368" x2={x - 1} y2="385" stroke={deep} strokeOpacity="0.35" strokeWidth="1.2" />
        ))}

        <path
          d="M 336 367 L 382 367 L 376 386 L 340 386 Z"
          fill={mid}
          stroke="rgba(28, 24, 20, 0.22)"
          strokeWidth="1"
        />
        {[343, 350, 358, 366, 374].map((x) => (
          <line key={`rc-${x}`} x1={x} y1="368" x2={x + 1} y2="385" stroke={deep} strokeOpacity="0.35" strokeWidth="1.2" />
        ))}
      </svg>
    );
  }

  // Layer 5: Floating Signature MOVA Hardware, Cord-Locks & Chest Print
  return (
    <svg viewBox="0 0 420 460" width="100%" height="100%" aria-hidden="true">
      <path
        d={MOVA_SHELL_PATH}
        fill="rgba(28, 24, 20, 0.03)"
        stroke={isHighlighted ? accent : 'rgba(28, 24, 20, 0.24)'}
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <MovaHardwareOverlay
        palette={palette}
        accent={accent}
        logoColor={logoColor}
        isHighlighted={isHighlighted}
      />
    </svg>
  );
}

export function StudioJacketSVG({ palette }) {
  const uid = useId().replace(/:/g, '');
  const accent = palette?.accent || '#9a5d32';
  const base = palette?.base || '#18191e';
  const mid = palette?.mid || '#252730';
  const highlight = palette?.highlight || '#333642';
  const deep = palette?.deep || '#0b0c10';
  const logoColor = palette?.logoColor || '#f4f5f7';

  return (
    <svg viewBox="0 0 420 460" width="100%" height="100%" aria-label="MOVA.ID Studio Jacket Preview">
      <defs>
        <linearGradient id={`studio-shell-${uid}`} x1="0.12" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="50%" stopColor={base} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="432" rx="115" ry="14" fill="rgba(28, 24, 20, 0.16)" />

      <path d={MOVA_HOOD_OUTER} fill={mid} stroke="rgba(28, 24, 20, 0.22)" strokeWidth="1.2" />
      <path d={MOVA_HOOD_INNER} fill={deep} opacity="0.28" />
      <path d={MOVA_SHELL_PATH} fill={`url(#studio-shell-${uid})`} stroke="rgba(28, 24, 20, 0.22)" strokeWidth="1.3" />
      <path d={MOVA_COLLAR_PATH} fill={mid} stroke="rgba(28, 24, 20, 0.18)" strokeWidth="1" />
      <path d="M 113 242 L 307 242" fill="none" stroke={deep} strokeOpacity="0.45" strokeWidth="2.2" />

      <MovaHardwareOverlay palette={palette} accent={accent} logoColor={logoColor} />
    </svg>
  );
}

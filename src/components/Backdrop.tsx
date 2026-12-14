const WAVE_ROWS = [
  { y: 334, segments: [[40, 70], [150, 70], [300, 50], [470, 90], [650, 60], [800, 70], [950, 60]] },
  { y: 356, segments: [[90, 60], [220, 80], [400, 55], [560, 80], [760, 70], [920, 90]] },
  { y: 384, segments: [[20, 60], [130, 50], [260, 90], [430, 60], [600, 100], [780, 70], [940, 80]] },
  { y: 425, segments: [[60, 80], [210, 60], [350, 110], [540, 70], [700, 90], [890, 70]] },
  { y: 475, segments: [[10, 70], [170, 100], [360, 80], [520, 110], [730, 80], [900, 90]] },
  { y: 535, segments: [[70, 100], [260, 90], [470, 120], [700, 100], [880, 120]] },
  { y: 590, segments: [[10, 90], [190, 120], [430, 100], [650, 130], [860, 110]] },
]

const SPARKLES = [
  [120, 350, 0.4, 0.9],
  [260, 420, 1.4, 1.2],
  [430, 370, 0.2, 0.7],
  [610, 455, 1.9, 1.5],
  [705, 380, 0.8, 1.1],
  [890, 430, 2.3, 1.3],
  [980, 360, 1.1, 0.8],
  [540, 540, 0.6, 1.6],
]

const CLOUDS = [
  {
    className: 'cloud cloud-one',
    x: 96,
    y: 92,
    opacity: 0.92,
    blocks: [
      [0, 22, 92, 16],
      [12, 12, 55, 14],
      [26, 2, 30, 12],
      [16, 36, 120, 10],
    ],
  },
  {
    className: 'cloud cloud-two',
    x: 388,
    y: 146,
    opacity: 0.72,
    blocks: [
      [0, 16, 68, 13],
      [10, 6, 40, 12],
      [22, 0, 20, 8],
      [8, 28, 94, 8],
    ],
  },
  {
    className: 'cloud cloud-three',
    x: 610,
    y: 62,
    opacity: 0.58,
    blocks: [
      [0, 14, 58, 11],
      [8, 5, 34, 11],
      [18, 0, 18, 7],
      [6, 24, 76, 7],
    ],
  },
]

export function Backdrop() {
  return (
    <svg
      className="backdrop"
      viewBox="0 0 1100 619"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#79c6da" />
          <stop offset="55%" stopColor="#b8e5e2" />
          <stop offset="100%" stopColor="#ffe6b6" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#46b1ae" />
          <stop offset="38%" stopColor="#2b939f" />
          <stop offset="100%" stopColor="#0e5a70" />
        </linearGradient>
        <linearGradient id="frontWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#116a78" stopOpacity="0.18" />
          <stop offset="18%" stopColor="#0e5d6f" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#062f3d" stopOpacity="0.97" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe6a0" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffd98f" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd98f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sceneVignette" cx="50%" cy="42%" r="70%">
          <stop offset="60%" stopColor="#06232c" stopOpacity="0" />
          <stop offset="100%" stopColor="#06232c" stopOpacity="0.38" />
        </radialGradient>
      </defs>

      <rect width="1100" height="320" fill="url(#sky)" />

      <g transform="translate(775 104)">
        <circle r="105" fill="url(#sunGlow)" />
        <g fill="#ffe7a6">
          <rect x="-15" y="-27" width="30" height="54" />
          <rect x="-27" y="-15" width="54" height="30" />
          <rect x="-35" y="-8" width="70" height="16" />
        </g>
        <rect x="-15" y="-15" width="30" height="30" fill="#fff3c9" />
        <rect x="-6" y="-22" width="12" height="8" fill="#fff3c9" opacity="0.8" />
      </g>

      {CLOUDS.map((cloud) => (
        <g key={cloud.className} transform={`translate(${cloud.x} ${cloud.y})`}>
          <g className={cloud.className} opacity={cloud.opacity} fill="#fff8e8">
            {cloud.blocks.map(([x, y, width, height], blockIndex) => (
              <rect
                key={blockIndex}
                x={x}
                y={y}
                width={width}
                height={height}
                opacity={blockIndex === 3 ? 0.55 : 1}
              />
            ))}
          </g>
        </g>
      ))}
      <g transform="translate(238 198)">
        <g className="cloud cloud-four" opacity="0.42" fill="#fff8e8">
          <rect x="0" y="18" width="54" height="10" />
          <rect x="10" y="8" width="30" height="10" />
          <rect x="20" y="2" width="14" height="6" />
        </g>
      </g>

      <g className="birds" stroke="#2e6472" strokeWidth="3" fill="none" opacity="0.6">
        <path d="M300 132 q9 -8 18 0 q9 -8 18 0" />
        <path d="M352 158 q7 -6 14 0 q7 -6 14 0" />
        <path d="M270 176 q6 -5 12 0 q6 -5 12 0" />
      </g>

      <path
        d="M0 312 L0 280 Q90 236 186 272 Q250 294 318 268 Q410 232 508 276 Q596 312 690 272 Q778 236 866 276 Q962 314 1100 262 L1100 330 L0 330 Z"
        fill="#7bb99f"
        opacity="0.92"
      />
      <path
        d="M0 326 L0 296 Q108 266 212 300 Q318 334 430 300 Q548 264 644 302 Q748 342 856 304 Q964 268 1100 300 L1100 340 L0 340 Z"
        fill="#5b9f8a"
      />
      <g fill="#3d7f6f">
        <path d="M0 322 q20 -24 40 0 q16 -18 36 0 l0 12 -76 0 z" />
        <path d="M78 326 q22 -28 44 0 q16 -18 34 0 l0 10 -78 0 z" />
        <path d="M176 320 q18 -22 38 0 q14 -14 30 0 l0 12 -68 0 z" />
        <path d="M268 328 q24 -30 48 0 q16 -16 36 0 l0 10 -84 0 z" />
        <path d="M382 322 q20 -24 42 0 q16 -16 32 0 l0 12 -74 0 z" />
        <path d="M486 328 q24 -28 44 0 q14 -14 30 0 l0 10 -74 0 z" />
        <path d="M584 320 q22 -26 42 0 q16 -14 32 0 l0 12 -74 0 z" />
        <path d="M684 326 q24 -28 46 0 q16 -16 36 0 l0 10 -82 0 z" />
        <path d="M790 320 q20 -24 40 0 q14 -14 30 0 l0 12 -70 0 z" />
        <path d="M894 326 q22 -28 44 0 q16 -16 34 0 l0 10 -78 0 z" />
        <path d="M992 320 q20 -26 42 0 q18 -16 36 0 q14 -12 30 0 l0 16 -108 0 z" />
      </g>
      <g fill="#2f6b5f">
        <path d="M44 300 l10 -34 10 34 z" />
        <path d="M72 306 l8 -26 8 26 z" />
        <path d="M160 304 l9 -30 9 30 z" />
        <path d="M238 300 l7 -22 7 22 z" />
        <path d="M330 304 l10 -32 10 32 z" />
        <path d="M458 306 l8 -24 8 24 z" />
        <path d="M540 300 l9 -28 9 28 z" />
        <path d="M630 304 l7 -22 7 22 z" />
        <path d="M730 306 l9 -30 9 30 z" />
        <path d="M834 302 l8 -26 8 26 z" />
        <path d="M936 306 l9 -30 9 30 z" />
        <path d="M1036 300 l7 -24 7 24 z" />
      </g>

      <rect y="318" width="1100" height="301" fill="url(#water)" />
      <rect y="314" width="1100" height="4" fill="#c4f0e5" opacity="0.55" />
      <rect y="318" width="1100" height="10" fill="#7fd7c9" opacity="0.24" />

      <g className="sun-reflection" fill="#ffe4a0">
        <rect x="750" y="330" width="50" height="5" opacity="0.5" />
        <rect x="738" y="344" width="74" height="5" opacity="0.38" />
        <rect x="754" y="360" width="42" height="5" opacity="0.42" />
        <rect x="728" y="380" width="94" height="5" opacity="0.3" />
        <rect x="746" y="402" width="58" height="5" opacity="0.3" />
        <rect x="720" y="430" width="110" height="6" opacity="0.22" />
        <rect x="748" y="462" width="54" height="6" opacity="0.2" />
        <rect x="710" y="500" width="130" height="7" opacity="0.14" />
      </g>

      <g className="wave-lines">
        {WAVE_ROWS.map((row, rowIndex) => (
          <g key={row.y} opacity={0.24 + rowIndex * 0.055}>
            {row.segments.map(([x, width], segmentIndex) => (
              <path
                key={`${x}-${segmentIndex}`}
                d={`M${x} ${row.y} q ${width / 2} -7 ${width} 0`}
                stroke="#a8efe4"
                strokeWidth={rowIndex > 4 ? 3 : 2}
                fill="none"
                className={rowIndex % 2 === 0 ? 'wave wave-a' : 'wave wave-b'}
                style={{ animationDelay: `${(rowIndex + segmentIndex) * 0.4}s` }}
              />
            ))}
          </g>
        ))}
      </g>

      <g className="lily-pads">
        <ellipse cx="980" cy="486" rx="34" ry="11" fill="#2d6f54" />
        <ellipse cx="980" cy="482" rx="26" ry="8" fill="#4f9b68" />
        <path d="M980 482 l16 -6 l-2 12 z" fill="#2c8e9b" opacity="0.55" />
        <ellipse cx="1042" cy="548" rx="27" ry="9" fill="#2d6f54" />
        <ellipse cx="1042" cy="545" rx="19" ry="6" fill="#56a06c" />
        <ellipse cx="924" cy="568" rx="22" ry="7" fill="#2d6f54" opacity="0.9" />
        <g>
          <rect x="1003" y="466" width="5" height="14" fill="#4f9b68" />
          <circle cx="1005" cy="462" r="6" fill="#ff9fb0" />
          <circle cx="1005" cy="462" r="2" fill="#ffe8a6" />
        </g>
      </g>

      <g className="distant-boat" fill="#1a5564" opacity="0.75">
        <path d="M540 414 q34 16 72 0 l-8 12 -56 0 z" />
        <rect x="576" y="392" width="30" height="4" />
        <path d="M574 395 l0 -20 4 0 0 20 z" />
        <path d="M584 395 l0 -28 3 0 0 28 z" />
        <path d="M592 395 l0 -16 3 0 0 16 z" />
      </g>

      <g className="underwater-fish" transform="translate(340 500)" opacity="0.22">
        <g className="fish-shadow-body">
          <ellipse cx="0" cy="0" rx="52" ry="20" fill="#073f4d" />
          <path d="M46 0 l30 -20 l-4 20 l4 20 z" fill="#073f4d" />
          <path d="M-30 -17 l16 -12 l4 14 z" fill="#073f4d" />
          <circle cx="-28" cy="-4" r="4" fill="#8fe7dc" opacity="0.6" />
        </g>
      </g>

      <g className="sparkles">
        {SPARKLES.map(([x, y, delay, scale], index) => (
          <g
            key={index}
            className="sparkle"
            transform={`translate(${x} ${y}) scale(${scale})`}
            style={{ animationDelay: `${delay}s` }}
          >
            <rect x="-1" y="-6" width="3" height="13" fill="#effff8" />
            <rect x="-6" y="-1" width="13" height="3" fill="#effff8" />
          </g>
        ))}
      </g>

      <rect width="1100" height="619" fill="url(#sceneVignette)" pointerEvents="none" />
    </svg>
  )
}

export function WaterFront() {
  return (
    <svg
      className="water-front"
      viewBox="0 0 1100 220"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="frontWater2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15758a" stopOpacity="0.12" />
          <stop offset="16%" stopColor="#0c5c70" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#032835" stopOpacity="0.98" />
        </linearGradient>
      </defs>
      <path
        d="M0 62 L40 62 L40 52 L92 52 L92 60 L150 60 L150 48 L214 48 L214 58 L280 58 L280 46 L354 46 L354 58 L430 58 L430 50 L508 50 L508 62 L590 62 L590 50 L666 50 L666 58 L742 58 L742 46 L818 46 L818 56 L890 56 L890 48 L962 48 L962 58 L1030 58 L1030 50 L1100 50 L1100 220 L0 220 Z"
        fill="url(#frontWater2)"
      />
      <path
        d="M0 62 L40 62 L40 52 L92 52 L92 60 L150 60 L150 48 L214 48 L214 58 L280 58 L280 46 L354 46 L354 58 L430 58 L430 50 L508 50 L508 62 L590 62 L590 50 L666 50 L666 58 L742 58 L742 46 L818 46 L818 56 L890 56 L890 48 L962 48 L962 58 L1030 58 L1030 50 L1100 50"
        stroke="#9fe9dc"
        strokeWidth="3"
        fill="none"
        opacity="0.35"
      />
      <g className="front-ripples" stroke="#7fd8cc" fill="none" opacity="0.5">
        <path d="M198 96 q16 -5 32 0" strokeWidth="3" />
        <path d="M244 118 q20 -6 40 0" strokeWidth="3" />
        <path d="M166 132 q18 -5 36 0" strokeWidth="2" />
        <path d="M268 152 q26 -7 52 0" strokeWidth="3" />
        <path d="M100 164 q22 -6 44 0" strokeWidth="2" />
        <path d="M880 110 q20 -6 40 0" strokeWidth="2" />
        <path d="M960 154 q24 -6 48 0" strokeWidth="2" />
      </g>
      <g className="ankle-ripples" fill="none" stroke="#bff5e9" opacity="0.65">
        <ellipse cx="205" cy="90" rx="26" ry="6" strokeWidth="2.5" />
        <ellipse cx="205" cy="90" rx="40" ry="9" strokeWidth="2" opacity="0.55" />
        <ellipse cx="274" cy="102" rx="22" ry="5" strokeWidth="2.5" />
        <ellipse cx="274" cy="102" rx="34" ry="8" strokeWidth="2" opacity="0.5" />
      </g>
      <g className="front-reeds">
        <g stroke="#3c8a61" strokeWidth="5" fill="none" strokeLinecap="square">
          <path d="M24 220 L24 130 q-12 -22 -24 -26" />
          <path d="M40 220 L40 150 q14 -18 28 -22" />
          <path d="M58 220 L58 120 q10 -18 20 -22" />
          <path d="M1064 220 L1064 126 q-12 -20 -24 -24" />
          <path d="M1082 220 L1082 148 q12 -18 18 -22" />
        </g>
        <g fill="#3c8a61">
          <path d="M24 150 q-14 -18 -27 -20 q10 18 27 20 z" />
          <path d="M42 170 q18 -18 34 -18 q-14 20 -34 18 z" />
          <path d="M1064 154 q-16 -16 -28 -18 q10 18 28 18 z" />
          <path d="M1082 176 q14 -16 26 -16 q-10 18 -26 16 z" />
        </g>
        <g fill="#57a86d">
          <path d="M24 132 q-10 -16 -20 -20 q6 18 20 20 z" />
          <path d="M58 138 q12 -16 22 -18 q-6 18 -22 18 z" />
          <path d="M1066 142 q-12 -16 -22 -18 q6 18 22 18 z" />
        </g>
      </g>
      <g className="front-rocks">
        <path d="M-10 220 L-10 180 L18 170 L46 180 L52 200 L40 220 Z" fill="#2a4f56" />
        <path d="M18 174 L44 182 L38 196 L12 188 Z" fill="#3d6a6f" />
        <path d="M1040 220 L1040 192 L1064 184 L1092 194 L1100 220 Z" fill="#274b52" />
      </g>
      <g className="lily-pads-front">
        <ellipse cx="700" cy="144" rx="30" ry="9" fill="#2d6f54" opacity="0.9" />
        <ellipse cx="700" cy="141" rx="22" ry="6" fill="#56a06c" opacity="0.9" />
        <ellipse cx="626" cy="190" rx="24" ry="8" fill="#275f49" opacity="0.85" />
        <ellipse cx="626" cy="187" rx="17" ry="5" fill="#4a9362" opacity="0.85" />
      </g>
    </svg>
  )
}

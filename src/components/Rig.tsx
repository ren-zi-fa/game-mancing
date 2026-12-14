import { BITE_WINDOW_MS, CHAR, type Phase, type Pose } from '../game/constants'
import type { ActiveFish, Fx } from '../game/types'

interface RigProps {
  phase: Phase
  pose: Pose
  bobber: { x: number; y: number }
  tension: number
  progress: number
  activeFish: ActiveFish | null
  fx: Fx
}

const HIDDEN_LINE_PHASES: Phase[] = ['intro', 'caught', 'escaped', 'snapped']

export function Rig({ phase, pose, bobber, tension, progress, activeFish, fx }: RigProps) {
  if (phase === 'intro') return null

  const showLine = !HIDDEN_LINE_PHASES.includes(phase)
  const tip = CHAR.tips[pose]
  const length = Math.hypot(bobber.x - tip.x, bobber.y - tip.y)
  const sagBase =
    phase === 'bite' || phase === 'reeling'
      ? 6
      : phase === 'casting'
        ? 24
        : Math.min(120, Math.max(40, length * 0.1))
  const sag = sagBase + (phase === 'reeling' ? (100 - Math.min(100, tension)) * 0.4 : 0)
  const control = {
    x: (tip.x + bobber.x) / 2,
    y: (tip.y + bobber.y) / 2 + sag,
  }
  const linePath = `M ${tip.x} ${tip.y} Q ${control.x} ${control.y} ${bobber.x} ${bobber.y}`

  const showBobber = phase !== 'bite'
  const jitter = phase === 'reeling' && tension > 72 ? 'bobber-jitter' : ''
  const biteProgress = Math.max(0.06, Math.min(1, progress / 100))

  return (
    <svg
      className="rig"
      viewBox={`0 0 ${CHAR.width} ${CHAR.height}`}
      aria-hidden="true"
      overflow="visible"
    >
      <path
        d={linePath}
        stroke="#062c36"
        strokeWidth={7}
        fill="none"
        opacity={showLine ? 0.55 : 0}
        strokeLinecap="round"
      />
      <path
        d={linePath}
        stroke="#fff5dc"
        strokeWidth={3}
        fill="none"
        opacity={showLine ? 0.9 : 0}
        strokeLinecap="round"
      />

      <g
        transform={`translate(${bobber.x} ${bobber.y})`}
        className="bobber-root"
        opacity={showLine ? 1 : 0}
      >
        <ellipse
          className="bobber-ripple bobber-ripple-one"
          cx="0"
          cy="20"
          rx="52"
          ry="12"
          fill="none"
          stroke="#bff6e8"
          strokeWidth="3"
          opacity="0"
        />
        <ellipse
          className="bobber-ripple bobber-ripple-two"
          cx="0"
          cy="20"
          rx="74"
          ry="17"
          fill="none"
          stroke="#bff6e8"
          strokeWidth="2"
          opacity="0"
        />

        {phase === 'reeling' && activeFish ? (
          <g opacity={0.22 + biteProgress * 0.35}>
            <ellipse cx="-8" cy="86" rx="92" ry="26" fill="#042b36" />
            <path d="M-84 86 l-42 -26 l8 26 l-8 26 z" fill="#042b36" />
            <circle cx="-44" cy="78" r="7" fill="#9be9dd" opacity="0.6" />
          </g>
        ) : null}

        {showBobber ? (
          <g className={`bobber-float ${jitter}`}>
            <rect x="-31" y="-46" width="62" height="94" rx="4" fill="#072a33" />
            <rect x="-23" y="-39" width="46" height="52" rx="2" fill="#ff6b52" />
            <rect x="-23" y="10" width="46" height="30" rx="2" fill="#fff1d2" />
            <rect x="-29" y="2" width="58" height="9" fill="#072a33" />
            <rect x="-13" y="-32" width="9" height="9" fill="#ffb199" />
            <rect x="-5" y="-54" width="10" height="12" fill="#072a33" />
            <rect x="-1" y="-66" width="6" height="12" fill="#fff1d2" />
            <circle cx="2" cy="-70" r="4" fill="#ffca5f" />
          </g>
        ) : null}

        {phase === 'waiting' && fx.nibble > 0 ? (
          <g key={`nibble-${fx.nibble}`} className="nibble-splash">
            <circle cx="0" cy="22" r="16" fill="none" stroke="#d5fff5" strokeWidth="4" />
            <circle cx="-18" cy="8" r="5" fill="#e9fff9" />
            <circle cx="14" cy="4" r="4" fill="#e9fff9" />
          </g>
        ) : null}

        {fx.splash > 0 ? (
          <g key={`splash-${fx.splash}`} className="splash">
            <g className="splash-ring">
              <ellipse
                cx="0"
                cy="20"
                rx="72"
                ry="20"
                fill="none"
                stroke="#e5fff8"
                strokeWidth="4"
              />
            </g>
            <g className="splash-arcs" stroke="#f2fffb" strokeWidth="6" fill="none">
              <path d="M-62 4 q-16 -38 -32 -58" />
              <path d="M-28 10 q-6 -48 -6 -72" />
              <path d="M20 8 q10 -44 18 -64" />
              <path d="M52 4 q22 -30 42 -46" />
            </g>
            <g fill="#e8fff8" className="splash-drops">
              <circle cx="-54" cy="-38" r="9" />
              <circle cx="-16" cy="-58" r="7" />
              <circle cx="26" cy="-52" r="8" />
              <circle cx="64" cy="-30" r="6" />
            </g>
          </g>
        ) : null}

        {phase === 'bite' ? (
          <g className="bite-alert" transform="translate(0 -110)">
            <g className="bite-bubble">
              <rect x="-152" y="-200" width="304" height="250" rx="16" fill="#072a33" />
              <rect x="-142" y="-190" width="284" height="230" rx="9" fill="#fff4d6" />
              <path d="M-30 50 L0 92 L30 50 Z" fill="#fff4d6" stroke="#072a33" strokeWidth="9" />
              <text
                x="0"
                y="-60"
                textAnchor="middle"
                fontFamily="Silkscreen, monospace"
                fontWeight="700"
                fontSize="150"
                fill="#ff6b52"
              >
                !
              </text>
              <rect x="-118" y="8" width="236" height="14" fill="#0d4653" opacity="0.5" />
              <rect
                className="bite-timer"
                x="-118"
                y="8"
                width="236"
                height="14"
                fill="#ffc857"
                style={{ animationDuration: `${BITE_WINDOW_MS}ms` }}
              />
            </g>
          </g>
        ) : null}
      </g>

      {phase === 'caught' && activeFish ? (
        <g
          key={`fish-jump-${fx.fishJump}`}
          transform={`translate(${bobber.x} ${bobber.y})`}
        >
          <g className="fish-jump">
            <image
              href={activeFish.fish.image}
              x="-250"
              y="-240"
              width="500"
              height="420"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>
      ) : null}
    </svg>
  )
}

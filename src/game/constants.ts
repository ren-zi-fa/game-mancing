import type { FishId } from './fish'

export type Pose = 'ready' | 'cast' | 'strike' | 'catch'
export type Phase =
  | 'intro'
  | 'ready'
  | 'charging'
  | 'casting'
  | 'waiting'
  | 'bite'
  | 'reeling'
  | 'caught'
  | 'escaped'
  | 'snapped'

export type Result =
  | {
      kind: 'catch'
      fish: FishId
      kg: number
      points: number
      isBest: boolean
    }
  | {
      kind: 'escape' | 'snap'
      fish: FishId
      title: string
      reason: string
    }

export type Toast = {
  key: number
  points: number
  name: string
}

export const BITE_WINDOW_MS = 2200

/** Reeling tuning. Kept generous so a round feels winnable for casual players. */
export const REEL = {
  /** Progress % gained per second while holding the reel. */
  holdProgress: 26,
  /** Base tension gained per second while holding the reel. */
  holdTension: 12,
  /** Extra tension per second scaled by fish strength. */
  strengthTension: 5,
  /** Tension lost per second while the line is slack. */
  releaseTension: 62,
  /** Progress lost per second while the line is slack. */
  releaseProgress: 0.8,
  /** Instant tension added by a fish pull. */
  pullTension: 6,
  /** Extra instant tension from a fish pull, scaled by strength. */
  pullStrength: 4,
  /** Progress lost per fish pull. */
  pullProgress: 1,
  /** Delay range between fish pulls. */
  pullMinMs: 1600,
  pullExtraMs: 1100,
} as const

/** Frame extracted from mancing-pose.jpeg. All frames share this canvas. */
export const CHAR = {
  width: 1431,
  height: 1500,
  feet: { x: 428.84, y: 1499 },
  tips: {
    ready: { x: 912, y: 11 },
    cast: { x: 920, y: 32 },
    strike: { x: 1399, y: 134 },
    catch: { x: 877, y: 32 },
  } satisfies Record<Pose, { x: number; y: number }>,
  sources: {
    ready: '/assets-game/characters/ready.png',
    cast: '/assets-game/characters/cast.png',
    strike: '/assets-game/characters/strike.png',
    catch: '/assets-game/characters/catch.png',
  } satisfies Record<Pose, string>,
}

/** Bobber resting in the air before a cast, in character-frame coordinates. */
export const HAND_BOBBER = { x: 1060, y: 880 }

export const CAST_TARGET = {
  wide: { minX: 2160, maxX: 2520, y: 1015, jitterY: 45 },
  compact: { minX: 1390, maxX: 1620, y: 970, jitterY: 40 },
}

export const REEL_END = {
  wide: { x: 1280, y: 1310 },
  compact: { x: 830, y: 1185 },
}

import type { Phase, Pose, Result, Toast } from './constants'
import type { FishSpecies } from './fish'
import type { SaveData } from './save'

export type GameView = 'collection' | 'help' | null

export interface Point {
  x: number
  y: number
}

export interface ActiveFish {
  fish: FishSpecies
  kg: number
}

export interface Fx {
  splash: number
  shake: number
  fishJump: number
  pull: number
  nibble: number
}

/** Public surface consumed by the UI components. */
export interface GameApi {
  phase: Phase
  pose: Pose
  power: number
  progress: number
  tension: number
  holding: boolean
  bobber: Point
  activeFish: ActiveFish | null
  result: Result | null
  save: SaveData
  toast: Toast | null
  view: GameView
  fx: Fx
  compact: boolean
  startGame: () => void
  again: () => void
  pressStart: () => void
  pressEnd: () => void
  toggleMute: () => void
  openView: (view: GameView) => void
  closeView: () => void
  resetData: () => void
}

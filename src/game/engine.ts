import type { Dispatch, MutableRefObject, SetStateAction } from 'react'
import type { GameAudio } from './audio'
import type { Phase, Result, Toast } from './constants'
import type { SaveData } from './save'
import type { ActiveFish, Fx, GameView, Point } from './types'

/**
 * The mutable core shared by every game round function. It bundles the
 * scheduler, audio access, the refs used inside animation loops, and the
 * setters that keep both a ref and React state in sync.
 */
export interface Engine {
  // scheduling
  addTimer: (callback: () => void, delay: number) => number
  clearTimers: () => void
  scheduleFrame: (callback: FrameRequestCallback) => number
  cancelFrame: () => void
  // audio
  audio: () => GameAudio
  // mutable core
  phaseRef: MutableRefObject<Phase>
  powerRef: MutableRefObject<number>
  progressRef: MutableRefObject<number>
  tensionRef: MutableRefObject<number>
  holdingRef: MutableRefObject<boolean>
  bobberRef: MutableRefObject<Point>
  activeFishRef: MutableRefObject<ActiveFish | null>
  resultRef: MutableRefObject<Result | null>
  viewRef: MutableRefObject<GameView>
  saveRef: MutableRefObject<SaveData>
  compactRef: MutableRefObject<boolean>
  castTargetRef: MutableRefObject<Point>
  // state setters
  setPower: Dispatch<SetStateAction<number>>
  setProgress: Dispatch<SetStateAction<number>>
  setTension: Dispatch<SetStateAction<number>>
  setActiveFish: Dispatch<SetStateAction<ActiveFish | null>>
  setToast: Dispatch<SetStateAction<Toast | null>>
  setFx: Dispatch<SetStateAction<Fx>>
  // ref + state helpers
  changePhase: (next: Phase) => void
  changeResult: (next: Result | null) => void
  changeBobber: (next: Point) => void
  setHoldingState: (next: boolean) => void
  commitSave: (updater: (current: SaveData) => SaveData) => void
}

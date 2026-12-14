import type { Phase, Pose } from './constants'

/** Which character sprite to show for a given game phase. */
export function poseFor(phase: Phase): Pose {
  if (phase === 'casting' || phase === 'charging') return 'cast'
  if (phase === 'bite' || phase === 'reeling') return 'strike'
  if (phase === 'caught') return 'catch'
  return 'ready'
}

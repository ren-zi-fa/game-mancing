import { useCallback, useEffect, useRef } from 'react'

export interface Scheduler {
  addTimer: (callback: () => void, delay: number) => number
  clearTimers: () => void
  scheduleFrame: (callback: FrameRequestCallback) => number
  cancelFrame: () => void
}

/**
 * Owns every `setTimeout` and the single animation frame used by the game
 * loops, and cancels all of them on unmount.
 */
export function useScheduler(): Scheduler {
  const timersRef = useRef<number[]>([])
  const frameRef = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const addTimer = useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((item) => item !== id)
      callback()
    }, delay)
    timersRef.current.push(id)
    return id
  }, [])

  const cancelFrame = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
  }, [])

  const scheduleFrame = useCallback((callback: FrameRequestCallback) => {
    frameRef.current = window.requestAnimationFrame(callback)
    return frameRef.current
  }, [])

  useEffect(() => {
    return () => {
      clearTimers()
      cancelFrame()
    }
  }, [clearTimers, cancelFrame])

  return { addTimer, clearTimers, scheduleFrame, cancelFrame }
}

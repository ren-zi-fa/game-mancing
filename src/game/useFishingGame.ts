import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GameAudio } from './audio'
import { CHAR, HAND_BOBBER, type Phase, type Result, type Toast } from './constants'
import type { Engine } from './engine'
import { FISH } from './fish'
import { poseFor } from './pose'
import { beginCharge as beginChargeRound, doCast as doCastRound, strike as strikeRound } from './rounds'
import { clearSave, emptySave, loadSave, persistSave, type SaveData } from './save'
import type { ActiveFish, Fx, GameApi, GameView, Point } from './types'
import { useMediaQuery } from './useMediaQuery'
import { useScheduler } from './useScheduler'

const EMPTY_FX: Fx = { splash: 0, shake: 0, fishJump: 0, pull: 0, nibble: 0 }

/**
 * Top-level game hook. It owns React state + refs, wires them into a stable
 * {@link Engine}, and exposes the input actions the UI calls. The actual
 * round transitions live in `rounds.ts`.
 */
export function useFishingGame(): GameApi {
  const compact = useMediaQuery('(max-width: 760px)')
  const { addTimer, clearTimers, scheduleFrame, cancelFrame } = useScheduler()

  // --- React state ------------------------------------------------------
  const [phase, setPhase] = useState<Phase>('intro')
  const [power, setPower] = useState(0.28)
  const [progress, setProgress] = useState(0)
  const [tension, setTension] = useState(0)
  const [holding, setHolding] = useState(false)
  const [bobber, setBobber] = useState<Point>({ ...HAND_BOBBER })
  const [activeFish, setActiveFish] = useState<ActiveFish | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)
  const [view, setView] = useState<GameView>(null)
  const [fx, setFx] = useState<Fx>(EMPTY_FX)
  const [save, setSave] = useState<SaveData>(() => loadSave())

  // --- Refs mirrored for the animation loops ---------------------------
  const phaseRef = useRef<Phase>('intro')
  const powerRef = useRef(0.28)
  const progressRef = useRef(0)
  const tensionRef = useRef(0)
  const holdingRef = useRef(false)
  const bobberRef = useRef<Point>({ ...HAND_BOBBER })
  const activeFishRef = useRef<ActiveFish | null>(null)
  const resultRef = useRef<Result | null>(null)
  const viewRef = useRef<GameView>(null)
  const saveRef = useRef(save)
  const compactRef = useRef(compact)
  const castTargetRef = useRef<Point>({ ...HAND_BOBBER })
  const audioRef = useRef<GameAudio | null>(null)

  const audio = useCallback(() => {
    if (!audioRef.current) audioRef.current = new GameAudio()
    return audioRef.current
  }, [])

  // --- Keep refs in sync with state ------------------------------------
  useEffect(() => {
    compactRef.current = compact
  }, [compact])

  useEffect(() => {
    viewRef.current = view
  }, [view])

  useEffect(() => {
    saveRef.current = save
    if (audioRef.current) audioRef.current.setMuted(save.muted)
  }, [save])

  // --- Preload images ---------------------------------------------------
  useEffect(() => {
    Object.values(CHAR.sources).forEach((src) => {
      const image = new Image()
      image.src = src
    })
    FISH.forEach((fish) => {
      const image = new Image()
      image.src = fish.image
    })
  }, [])

  // --- State helpers (write both the ref and React state) ---------------
  const changePhase = useCallback((next: Phase) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  const changeResult = useCallback((next: Result | null) => {
    resultRef.current = next
    setResult(next)
  }, [])

  const changeBobber = useCallback((next: Point) => {
    bobberRef.current = next
    setBobber(next)
  }, [])

  const setHoldingState = useCallback((next: boolean) => {
    holdingRef.current = next
    setHolding(next)
  }, [])

  const commitSave = useCallback((updater: (current: SaveData) => SaveData) => {
    setSave((current) => {
      const next = updater(current)
      saveRef.current = next
      persistSave(next)
      return next
    })
  }, [])

  // --- The shared engine -------------------------------------------------
  const engine = useMemo<Engine>(
    () => ({
      addTimer,
      clearTimers,
      scheduleFrame,
      cancelFrame,
      audio,
      phaseRef,
      powerRef,
      progressRef,
      tensionRef,
      holdingRef,
      bobberRef,
      activeFishRef,
      resultRef,
      viewRef,
      saveRef,
      compactRef,
      castTargetRef,
      setPower,
      setProgress,
      setTension,
      setActiveFish,
      setToast,
      setFx,
      changePhase,
      changeResult,
      changeBobber,
      setHoldingState,
      commitSave,
    }),
    [
      addTimer,
      clearTimers,
      scheduleFrame,
      cancelFrame,
      audio,
      changePhase,
      changeResult,
      changeBobber,
      setHoldingState,
      commitSave,
    ],
  )

  // --- Round actions ----------------------------------------------------
  const beginCharge = useCallback(() => beginChargeRound(engine), [engine])
  const doCast = useCallback(() => doCastRound(engine), [engine])
  const strike = useCallback(() => strikeRound(engine), [engine])

  const resetRound = useCallback(() => {
    clearTimers()
    cancelFrame()
    powerRef.current = 0.28
    progressRef.current = 0
    tensionRef.current = 0
    activeFishRef.current = null
    castTargetRef.current = { ...HAND_BOBBER }
    changePhase('ready')
    setPower(0.28)
    setProgress(0)
    setTension(0)
    setHoldingState(false)
    setActiveFish(null)
    changeResult(null)
    setToast(null)
    changeBobber({ ...HAND_BOBBER })
    setFx(EMPTY_FX)
  }, [changeBobber, changePhase, changeResult, clearTimers, cancelFrame, setHoldingState])

  const startGame = useCallback(() => {
    const sound = audio()
    sound.init()
    sound.setMuted(saveRef.current.muted)
    sound.start()
    resetRound()
  }, [audio, resetRound])

  const again = useCallback(() => {
    const sound = audio()
    sound.init()
    sound.setMuted(saveRef.current.muted)
    sound.click()
    resetRound()
  }, [audio, resetRound])

  // --- Input ------------------------------------------------------------
  const pressStart = useCallback(() => {
    const current = phaseRef.current
    if (viewRef.current) return
    if (current === 'ready') {
      beginCharge()
      return
    }
    if (current === 'bite') {
      strike()
      return
    }
    if (current === 'reeling') {
      setHoldingState(true)
    }
  }, [beginCharge, setHoldingState, strike])

  const pressEnd = useCallback(() => {
    if (phaseRef.current === 'charging') {
      doCast()
      return
    }
    if (phaseRef.current === 'reeling') {
      setHoldingState(false)
    }
  }, [doCast, setHoldingState])

  // --- Meta actions -----------------------------------------------------
  const toggleMute = useCallback(() => {
    audio().init()
    const nextMuted = !saveRef.current.muted
    commitSave((current) => ({ ...current, muted: nextMuted }))
    audio().setMuted(nextMuted)
    if (!nextMuted) audio().click()
  }, [audio, commitSave])

  const openView = useCallback((next: GameView) => {
    const current = phaseRef.current
    if (!['ready', 'intro', 'caught', 'escaped', 'snapped'].includes(current)) {
      audio().click()
      return
    }
    audio().click()
    viewRef.current = next
    setView(next)
  }, [audio])

  const closeView = useCallback(() => {
    audio().click()
    viewRef.current = null
    setView(null)
  }, [audio])

  const resetData = useCallback(() => {
    clearSave()
    const fresh = emptySave()
    saveRef.current = fresh
    setSave(fresh)
    audio().setMuted(false)
    viewRef.current = null
    setView(null)
    resetRound()
  }, [audio, resetRound])

  // --- Keyboard ---------------------------------------------------------
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        if (viewRef.current) closeView()
        else if (resultRef.current) again()
        return
      }
      if (event.code !== 'Space' && event.code !== 'Enter') return
      if (event.repeat) return
      if (viewRef.current) return
      event.preventDefault()

      if (phaseRef.current === 'intro') {
        startGame()
        return
      }
      if (resultRef.current) {
        again()
        return
      }
      pressStart()
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code !== 'Space' && event.code !== 'Enter') return
      pressEnd()
    }

    const handleBlur = () => {
      pressEnd()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [again, closeView, pressEnd, pressStart, startGame])

  return {
    phase,
    pose: poseFor(phase),
    power,
    progress,
    tension,
    holding,
    bobber,
    activeFish,
    result,
    save,
    toast,
    view,
    fx,
    compact,
    startGame,
    again,
    pressStart,
    pressEnd,
    toggleMute,
    openView,
    closeView,
    resetData,
  }
}

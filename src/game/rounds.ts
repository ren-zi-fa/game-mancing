import { BITE_WINDOW_MS, CAST_TARGET, REEL, REEL_END } from './constants'
import type { Engine } from './engine'
import { calcPoints, pickFish, rollKg } from './fish'
import type { Point } from './types'

/**
 * A single fishing round, broken into small transition functions. Each one
 * reads and writes the mutable {@link Engine}, so they stay pure of React and
 * are easy to follow (and to unit test) in isolation.
 */

/** Hold to charge cast power, driven by an animation frame loop. */
export function beginCharge(engine: Engine): void {
  engine.clearTimers()
  engine.cancelFrame()
  engine.changePhase('charging')
  engine.powerRef.current = 0.28
  engine.setPower(0.28)
  engine.audio().init()

  let last = performance.now()
  const loop = (now: number) => {
    if (engine.phaseRef.current !== 'charging') return
    const delta = Math.min(0.05, (now - last) / 1000)
    last = now
    engine.powerRef.current = Math.min(1, engine.powerRef.current + delta / 1.15)
    engine.setPower(engine.powerRef.current)
    engine.scheduleFrame(loop)
  }
  engine.scheduleFrame(loop)
}

/** Release the cast: animate the bobber to its target, then start the wait. */
export function doCast(engine: Engine): void {
  const compactMode = engine.compactRef.current
  const config = compactMode ? CAST_TARGET.compact : CAST_TARGET.wide
  const castPower = engine.powerRef.current
  const target: Point = {
    x:
      config.minX +
      castPower * (config.maxX - config.minX) +
      (Math.random() - 0.5) * 40,
    y: config.y + (Math.random() - 0.5) * config.jitterY,
  }
  engine.castTargetRef.current = target

  engine.clearTimers()
  engine.cancelFrame()
  engine.changePhase('casting')
  engine.audio().cast()

  const from = { ...engine.bobberRef.current }
  const duration = 680
  const startedAt = performance.now()

  const loop = (now: number) => {
    if (engine.phaseRef.current !== 'casting') return
    const t = Math.min(1, (now - startedAt) / duration)
    const eased = 1 - Math.pow(1 - t, 2)
    const arc = Math.sin(Math.PI * t) * (compactMode ? 170 : 300)
    engine.changeBobber({
      x: from.x + (target.x - from.x) * eased,
      y: from.y + (target.y - from.y) * eased - arc,
    })

    if (t < 1) {
      engine.scheduleFrame(loop)
      return
    }

    engine.changeBobber(target)
    engine.changePhase('waiting')
    engine.audio().splash()
    engine.setFx((current) => ({ ...current, splash: current.splash + 1 }))

    const fish = pickFish(castPower)
    const caught = { fish, kg: rollKg(fish) }
    engine.activeFishRef.current = caught
    engine.setActiveFish(caught)

    // Give the player two chances to react before the fish escapes, so a
    // slightly late tap never costs the whole round.
    let bitesLeft = 1
    const nextWait = () => 1400 + Math.random() * 2200
    const armBite = () => {
      engine.addTimer(() => {
        if (engine.phaseRef.current !== 'waiting') return
        const current = engine.activeFishRef.current
        if (!current) return
        engine.clearTimers()
        engine.changePhase('bite')
        engine.audio().bite()
        engine.setFx((value) => ({
          ...value,
          splash: value.splash + 1,
          shake: value.shake + 1,
        }))
        engine.addTimer(() => {
          if (engine.phaseRef.current !== 'bite') return
          engine.clearTimers()
          if (bitesLeft > 0) {
            bitesLeft -= 1
            engine.changePhase('waiting')
            engine.audio().alert()
            engine.setFx((value) => ({
              ...value,
              nibble: value.nibble + 1,
              splash: value.splash + 1,
            }))
            armBite()
            return
          }
          engine.changePhase('escaped')
          engine.audio().escape()
          engine.setHoldingState(false)
          engine.addTimer(() => {
            engine.changeResult({
              kind: 'escape',
              fish: current.fish.id,
              title: 'Ikan Lepas!',
              reason: 'Kamu terlambat menyentak. Ikan kabur membawa umpan.',
            })
          }, 750)
        }, BITE_WINDOW_MS)
      }, nextWait())
    }
    armBite()

    const nibbleLoop = () => {
      engine.addTimer(() => {
        if (engine.phaseRef.current !== 'waiting') return
        engine.setFx((value) => ({ ...value, nibble: value.nibble + 1 }))
        nibbleLoop()
      }, 850 + Math.random() * 1600)
    }
    nibbleLoop()
  }

  engine.scheduleFrame(loop)
}

/** Land the catch: award points, update the collection, show the result. */
export function catchFish(engine: Engine): void {
  const caught = engine.activeFishRef.current
  if (!caught) return
  engine.clearTimers()
  engine.cancelFrame()
  engine.changePhase('caught')
  engine.setHoldingState(false)
  engine.setProgress(100)
  engine.audio().catch()
  engine.setFx((value) => ({
    ...value,
    fishJump: value.fishJump + 1,
    splash: value.splash + 1,
    shake: value.shake + 1,
  }))

  const points = calcPoints(caught.fish, caught.kg)
  const isBest = points > engine.saveRef.current.bestCatch
  engine.commitSave((current) => ({
    ...current,
    points: current.points + points,
    bestCatch: Math.max(current.bestCatch, points),
    totalCatches: current.totalCatches + 1,
    collection: {
      ...current.collection,
      [caught.fish.id]: (current.collection[caught.fish.id] ?? 0) + 1,
    },
  }))
  engine.setToast({ key: Date.now(), points, name: caught.fish.name })

  if (isBest) {
    engine.addTimer(() => engine.audio().newRecord(), 420)
  }

  engine.addTimer(() => {
    engine.changeResult({
      kind: 'catch',
      fish: caught.fish.id,
      kg: caught.kg,
      points,
      isBest,
    })
  }, 950)
}

/** Reel the fish in: holding builds progress and tension; release cools down. */
export function startReeling(engine: Engine): void {
  const caught = engine.activeFishRef.current
  if (!caught) return
  const target = engine.castTargetRef.current
  const end = engine.compactRef.current ? REEL_END.compact : REEL_END.wide
  let last = performance.now()
  let tickAt = 0

  const loop = (now: number) => {
    if (engine.phaseRef.current !== 'reeling') return
    const delta = Math.min(0.05, (now - last) / 1000)
    last = now
    const fish = engine.activeFishRef.current
    if (!fish) return

    if (engine.holdingRef.current) {
      engine.progressRef.current = Math.min(
        100,
        engine.progressRef.current +
          delta * (REEL.holdProgress + (fish.fish.rarity === 'epic' ? 2 : 0)),
      )
      engine.tensionRef.current = Math.min(
        100,
        engine.tensionRef.current +
          delta * (REEL.holdTension + fish.fish.strength * REEL.strengthTension),
      )
      tickAt += delta
      if (tickAt > 0.105) {
        tickAt = 0
        engine.audio().reelTick()
      }
    } else {
      engine.tensionRef.current = Math.max(
        0,
        engine.tensionRef.current - delta * REEL.releaseTension,
      )
      engine.progressRef.current = Math.max(
        0,
        engine.progressRef.current - delta * REEL.releaseProgress,
      )
    }

    if (engine.tensionRef.current >= 100) {
      engine.clearTimers()
      engine.cancelFrame()
      engine.changePhase('snapped')
      engine.setHoldingState(false)
      engine.audio().snap()
      engine.setFx((value) => ({
        ...value,
        shake: value.shake + 1,
        splash: value.splash + 1,
      }))
      engine.addTimer(() => {
        engine.changeResult({
          kind: 'snap',
          fish: fish.fish.id,
          title: 'Tali Putus!',
          reason: 'Tegangan terlalu tinggi. Ikan besar itu lolos.',
        })
      }, 850)
      return
    }

    if (engine.progressRef.current >= 100) {
      engine.progressRef.current = 100
      catchFish(engine)
      return
    }

    const t = Math.min(1, engine.progressRef.current / 100)
    const eased = t * t * (3 - 2 * t)
    engine.changeBobber({
      x: target.x + (end.x - target.x) * eased,
      y: target.y + (end.y - target.y) * eased,
    })
    engine.setProgress(engine.progressRef.current)
    engine.setTension(engine.tensionRef.current)
    engine.scheduleFrame(loop)
  }

  engine.scheduleFrame(loop)
}

/** Schedule the next random fish "pull" that spikes tension while reeling. */
export function schedulePull(engine: Engine): void {
  engine.addTimer(() => {
    if (engine.phaseRef.current !== 'reeling') return
    const caught = engine.activeFishRef.current
    if (!caught) return
    engine.tensionRef.current = Math.min(
      100,
      engine.tensionRef.current + REEL.pullTension + caught.fish.strength * REEL.pullStrength,
    )
    engine.progressRef.current = Math.max(
      0,
      engine.progressRef.current - REEL.pullProgress,
    )
    engine.setFx((value) => ({
      ...value,
      pull: value.pull + 1,
      shake: value.shake + 1,
      splash: value.splash + 1,
    }))
    engine.audio().pull()
    schedulePull(engine)
  }, REEL.pullMinMs + Math.random() * REEL.pullExtraMs)
}

/** Strike on a bite: switch to reeling and kick off the pull cadence. */
export function strike(engine: Engine): void {
  if (engine.phaseRef.current !== 'bite') return
  const caught = engine.activeFishRef.current
  if (!caught) return
  engine.clearTimers()
  engine.cancelFrame()
  engine.changePhase('reeling')
  engine.audio().hook()
  engine.setFx((value) => ({
    ...value,
    splash: value.splash + 1,
    shake: value.shake + 1,
  }))
  engine.progressRef.current = 5
  engine.tensionRef.current = 8
  engine.setProgress(5)
  engine.setTension(8)
  engine.setHoldingState(true)
  startReeling(engine)
  schedulePull(engine)
}

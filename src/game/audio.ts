type ToneOptions = {
  freq: number
  endFreq?: number
  duration?: number
  type?: OscillatorType
  gain?: number
  when?: number
  attack?: number
}

type NoiseOptions = {
  duration?: number
  gain?: number
  filterType?: BiquadFilterType
  freqStart?: number
  freqEnd?: number
}

/**
 * Tiny WebAudio synth so the game has sound without shipping audio files.
 * Everything is generated on demand and lazily unlocked by the first tap.
 */
export class GameAudio {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private noiseBuffer: AudioBuffer | null = null
  muted = false

  init(): void {
    if (typeof window === 'undefined') return
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (!Ctor) return
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.55
      this.master.connect(this.ctx.destination)
      this.noiseBuffer = this.createNoiseBuffer(this.ctx)
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.02)
    }
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const seconds = 1
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i += 1) {
      data[i] = Math.random() * 2 - 1
    }
    return buffer
  }

  private ready(): AudioContext | null {
    if (!this.ctx || !this.master || this.muted) return null
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private tone({
    freq,
    endFreq,
    duration = 0.15,
    type = 'sine',
    gain = 0.07,
    when = 0,
    attack = 0.006,
  }: ToneOptions): void {
    const ctx = this.ready()
    if (!ctx || !this.master) return
    const start = ctx.currentTime + when
    const oscillator = ctx.createOscillator()
    const envelope = ctx.createGain()
    oscillator.type = type
    oscillator.frequency.setValueAtTime(Math.max(20, freq), start)
    if (endFreq) {
      oscillator.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        start + duration,
      )
    }
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.exponentialRampToValueAtTime(gain, start + attack)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    oscillator.connect(envelope)
    envelope.connect(this.master)
    oscillator.start(start)
    oscillator.stop(start + duration + 0.02)
  }

  private noise({
    duration = 0.3,
    gain = 0.08,
    filterType = 'lowpass',
    freqStart = 1200,
    freqEnd = 400,
  }: NoiseOptions): void {
    const ctx = this.ready()
    if (!ctx || !this.master || !this.noiseBuffer) return
    const start = ctx.currentTime
    const source = ctx.createBufferSource()
    source.buffer = this.noiseBuffer
    const filter = ctx.createBiquadFilter()
    filter.type = filterType
    filter.frequency.setValueAtTime(freqStart, start)
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      start + duration,
    )
    filter.Q.value = 0.9
    const envelope = ctx.createGain()
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.exponentialRampToValueAtTime(gain, start + 0.02)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    source.connect(filter)
    filter.connect(envelope)
    envelope.connect(this.master)
    source.start(start)
    source.stop(start + duration + 0.02)
  }

  click(): void {
    this.tone({ freq: 620, endFreq: 480, duration: 0.06, type: 'square', gain: 0.035 })
  }

  cast(): void {
    this.noise({
      duration: 0.42,
      gain: 0.08,
      filterType: 'bandpass',
      freqStart: 2200,
      freqEnd: 320,
    })
    this.tone({ freq: 260, endFreq: 90, duration: 0.3, type: 'triangle', gain: 0.03 })
  }

  splash(big = false): void {
    this.noise({
      duration: big ? 0.5 : 0.3,
      gain: big ? 0.12 : 0.07,
      filterType: 'lowpass',
      freqStart: 1600,
      freqEnd: 260,
    })
    this.tone({
      freq: big ? 180 : 260,
      endFreq: 70,
      duration: 0.18,
      type: 'sine',
      gain: 0.03,
    })
  }

  bite(): void {
    this.tone({ freq: 880, duration: 0.1, type: 'square', gain: 0.05 })
    this.tone({ freq: 1174, duration: 0.12, type: 'square', gain: 0.05, when: 0.11 })
    this.tone({ freq: 1568, duration: 0.16, type: 'square', gain: 0.04, when: 0.24 })
  }

  alert(): void {
    this.tone({ freq: 740, duration: 0.09, type: 'triangle', gain: 0.045 })
    this.tone({ freq: 990, duration: 0.12, type: 'triangle', gain: 0.045, when: 0.1 })
  }

  hook(): void {
    this.tone({ freq: 520, endFreq: 1040, duration: 0.18, type: 'sawtooth', gain: 0.04 })
    this.splash(false)
  }

  reelTick(): void {
    this.tone({ freq: 1500, endFreq: 1150, duration: 0.035, type: 'square', gain: 0.022 })
  }

  pull(): void {
    this.tone({ freq: 140, endFreq: 60, duration: 0.32, type: 'sawtooth', gain: 0.05 })
    this.noise({
      duration: 0.24,
      gain: 0.06,
      filterType: 'lowpass',
      freqStart: 700,
      freqEnd: 200,
    })
  }

  catch(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((freq, index) => {
      this.tone({
        freq,
        duration: 0.22,
        type: 'triangle',
        gain: 0.06,
        when: index * 0.1,
      })
      this.tone({
        freq: freq / 2,
        duration: 0.24,
        type: 'sine',
        gain: 0.03,
        when: index * 0.1,
      })
    })
    this.noise({
      duration: 0.5,
      gain: 0.03,
      filterType: 'highpass',
      freqStart: 1800,
      freqEnd: 4000,
    })
  }

  snap(): void {
    this.noise({
      duration: 0.3,
      gain: 0.12,
      filterType: 'highpass',
      freqStart: 2600,
      freqEnd: 900,
    })
    this.tone({ freq: 420, endFreq: 70, duration: 0.45, type: 'sawtooth', gain: 0.06 })
  }

  escape(): void {
    this.tone({ freq: 420, endFreq: 300, duration: 0.18, type: 'triangle', gain: 0.04 })
    this.tone({
      freq: 300,
      endFreq: 170,
      duration: 0.3,
      type: 'triangle',
      gain: 0.04,
      when: 0.16,
    })
    this.noise({
      duration: 0.2,
      gain: 0.04,
      filterType: 'lowpass',
      freqStart: 900,
      freqEnd: 300,
    })
  }

  start(): void {
    const notes = [392, 523.25, 659.25]
    notes.forEach((freq, index) => {
      this.tone({
        freq,
        duration: 0.2,
        type: 'triangle',
        gain: 0.055,
        when: index * 0.11,
      })
    })
  }

  newRecord(): void {
    const notes = [659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((freq, index) => {
      this.tone({
        freq,
        duration: 0.18,
        type: 'square',
        gain: 0.035,
        when: index * 0.09,
      })
    })
  }
}

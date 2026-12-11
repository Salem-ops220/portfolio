class AmbientSoundEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private osc1: OscillatorNode | null = null
  private osc2: OscillatorNode | null = null
  private lfo: OscillatorNode | null = null
  private ambientEnabled = false
  private clicksEnabled = true
  private lastClickMs = 0

  private ensureContext(): AudioContext | null {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      if (!this.ctx) {
        this.ctx = new AudioCtx()
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume()
      }
      return this.ctx
    } catch {
      return null
    }
  }

  public isEnabled(): boolean {
    return this.clicksEnabled
  }

  public isAmbientPlaying(): boolean {
    return this.ambientEnabled
  }

  /**
   * Toggle site audio:
   * - If currently muted → unmutes click SFX + starts subtle ambient editorial pad
   * - If clicks are on & ambient off → starts ambient pad (keeps clicks on)
   * - If both are on → mutes everything cleanly
   */
  public toggle(): boolean {
    if (this.clicksEnabled && this.ambientEnabled) {
      this.stopAmbient()
      this.clicksEnabled = false
      return false
    }
    this.clicksEnabled = true
    if (!this.ambientEnabled) {
      this.startAmbient()
    }
    return true
  }

  private startAmbient(): void {
    const ctx = this.ensureContext()
    if (!ctx || this.ambientEnabled) return

    try {
      const now = ctx.currentTime
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.0001, now)
      master.gain.exponentialRampToValueAtTime(0.022, now + 0.9)

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(420, now)
      filter.Q.setValueAtTime(1.2, now)

      const osc1 = ctx.createOscillator()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(110, now)

      const osc2 = ctx.createOscillator()
      osc2.type = 'triangle'
      osc2.frequency.setValueAtTime(164.81, now)

      const osc2Gain = ctx.createGain()
      osc2Gain.gain.setValueAtTime(0.32, now)

      const lfo = ctx.createOscillator()
      lfo.type = 'sine'
      lfo.frequency.setValueAtTime(0.14, now)
      const lfoGain = ctx.createGain()
      lfoGain.gain.setValueAtTime(140, now)

      lfo.connect(lfoGain)
      lfoGain.connect(filter.frequency)

      osc1.connect(filter)
      osc2.connect(osc2Gain)
      osc2Gain.connect(filter)
      filter.connect(master)
      master.connect(ctx.destination)

      osc1.start(now)
      osc2.start(now)
      lfo.start(now)

      this.masterGain = master
      this.osc1 = osc1
      this.osc2 = osc2
      this.lfo = lfo
      this.ambientEnabled = true
    } catch {
      this.ambientEnabled = false
    }
  }

  private stopAmbient(): void {
    if (!this.ctx || !this.masterGain) {
      this.ambientEnabled = false
      return
    }
    const now = this.ctx.currentTime
    try {
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
      const o1 = this.osc1
      const o2 = this.osc2
      const lfo = this.lfo
      setTimeout(() => {
        try {
          o1?.stop()
          o2?.stop()
          lfo?.stop()
        } catch {
          // ignore
        }
      }, 380)
    } catch {
      // ignore
    }
    this.osc1 = null
    this.osc2 = null
    this.lfo = null
    this.masterGain = null
    this.ambientEnabled = false
  }

  /**
   * Studio-crafted two-layer tactile click sound played on every click inside the website.
   * - Interactive targets (buttons/links/cards): crisp mechanical click + warm ceramic transient.
   * - General page clicks: softer, subtle paper-tap tick.
   */
  public playClick(isInteractive = true): void {
    if (!this.clicksEnabled) return
    const nowMs = performance.now()
    if (nowMs - this.lastClickMs < 55) return
    this.lastClickMs = nowMs

    const ctx = this.ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime

      // Layer 1: Short warm pitched body (precision ceramic/wooden pop)
      const osc = ctx.createOscillator()
      const bodyGain = ctx.createGain()
      osc.type = 'triangle'
      const startFreq = isInteractive ? 820 : 540
      const endFreq = isInteractive ? 310 : 220
      const peakGain = isInteractive ? 0.065 : 0.032

      osc.frequency.setValueAtTime(startFreq, now)
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.036)

      bodyGain.gain.setValueAtTime(0.0001, now)
      bodyGain.gain.linearRampToValueAtTime(peakGain, now + 0.004)
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048)

      osc.connect(bodyGain)
      bodyGain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.052)

      // Layer 2: Crisp 12ms filtered transient snap
      const bufSize = Math.floor(ctx.sampleRate * 0.014)
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate)
      const data = noiseBuf.getChannelData(0)
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize)
      }

      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuf

      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.setValueAtTime(isInteractive ? 2400 : 1600, now)
      bp.Q.setValueAtTime(1.8, now)

      const noiseGain = ctx.createGain()
      noiseGain.gain.setValueAtTime(isInteractive ? 0.045 : 0.02, now)
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014)

      noise.connect(bp)
      bp.connect(noiseGain)
      noiseGain.connect(ctx.destination)
      noise.start(now)
    } catch {
      // ignore
    }
  }

  public playTick(pitch = 620): void {
    if (!this.clicksEnabled) return
    const nowMs = performance.now()
    if (nowMs - this.lastClickMs < 55) return
    this.lastClickMs = nowMs

    const ctx = this.ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(pitch, now)
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, now + 0.045)

      gain.gain.setValueAtTime(0.055, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.055)
    } catch {
      // ignore
    }
  }
}

export const soundEngine = new AmbientSoundEngine()

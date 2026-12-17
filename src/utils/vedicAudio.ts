/**
 * Vedic Audio Engine - Authentic 136.1 Hz Meditative Om Chant & Audio Manager
 * 
 * Frequency: 136.1 Hz (Traditional Cosmic Sadja Earth Frequency)
 * Features:
 *   - Singleton AudioContext (No duplicate contexts created)
 *   - Robust browser autoplay handling (deferred unlock on first interaction if suspended)
 *   - Duplicate playback prevention & clean node lifecycle
 *   - 100% Client-Side Harmonic Web Audio Synthesis (zero external audio file dependency / network 404s)
 *   - Meditative sound arc: gentle fade-in (0.8s), deep resonant "Oooo" formant (2.0s),
 *     smooth glide into nasal "Mmmm" resonance (2.4s), long harmonic fade-out (2.3s)
 *   - Master atmospheric volume ~22%
 */

interface ActiveSoundNodes {
  oscillators: OscillatorNode[];
  gains: GainNode[];
  filters: BiquadFilterNode[];
}

class VedicAudioManager {
  private audioCtx: AudioContext | null = null;
  private currentNodes: ActiveSoundNodes | null = null;
  private currentPlayId: number = 0;
  private isPlaying: boolean = false;
  private onEndedCallback: (() => void) | null = null;
  private endTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingAutoplayChant: boolean = false;
  private gestureListenerAttached: boolean = false;

  /**
   * Lazily initialize or retrieve the single AudioContext instance
   */
  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.audioCtx || this.audioCtx.state === 'closed') {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextClass) return null;

      try {
        this.audioCtx = new AudioContextClass();
      } catch (err) {
        console.warn('[VedicAudio] Could not initialize AudioContext:', err);
        return null;
      }
    }

    return this.audioCtx;
  }

  /**
   * Setup one-time window listener for browsers with strict autoplay policies
   */
  private setupAutoplayUnlock() {
    if (this.gestureListenerAttached || typeof window === 'undefined') return;
    this.gestureListenerAttached = true;

    const unlockEvents = ['click', 'touchstart', 'touchend', 'pointerdown', 'keydown'];

    const handleInteraction = async () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, handleInteraction);
      });
      this.gestureListenerAttached = false;

      const ctx = this.getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          // Ignore
        }
      }

      // If an Om chant was requested while blocked, play it once now
      if (this.pendingAutoplayChant) {
        this.pendingAutoplayChant = false;
        this.executeSynthesizeChant();
      }
    };

    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, handleInteraction, { once: true, passive: true });
    });
  }

  /**
   * Check if audio is currently playing
   */
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * Play the 136.1 Hz Vedic Om sound once.
   * If autoplay is suspended, queues playback on the user's first tap/click.
   */
  public async playOmChant(onComplete?: () => void): Promise<boolean> {
    // 1. Cleanly stop any existing sound to prevent duplicate instances
    this.stop(false);

    this.onEndedCallback = onComplete || null;

    const ctx = this.getAudioContext();
    if (!ctx) return false;

    // Handle browser autoplay policies
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Autoplay policy prevented immediate resume
      }
    }

    if (ctx.state === 'suspended') {
      // Defer playback to user's first interaction
      this.pendingAutoplayChant = true;
      this.setupAutoplayUnlock();
      return true;
    }

    return this.executeSynthesizeChant();
  }

  /**
   * Synthesize the sacred 136.1 Hz Om Chant using the active single AudioContext
   */
  private executeSynthesizeChant(): boolean {
    const ctx = this.getAudioContext();
    if (!ctx || ctx.state === 'closed') {
      this.isPlaying = false;
      return false;
    }

    // Assign unique playId to discard stale timeouts and prevent race conditions
    const playId = ++this.currentPlayId;
    this.isPlaying = true;

    try {
      const now = ctx.currentTime;
      const totalDuration = 7.5; // ~7.5 seconds meditative chant

      // Master Gain for smooth volume envelope (starts silent -> gentle fade-in -> long fade-out)
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.exponentialRampToValueAtTime(0.22, now + 0.85); // Fade in
      masterGain.gain.setValueAtTime(0.22, now + 4.3); // Sustain
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + totalDuration); // Fade out
      masterGain.connect(ctx.destination);

      // Fundamental frequency: 136.1 Hz (Sadja Earth Tone)
      const baseFreq = 136.1;

      // Additive harmonic spectrum: fundamental + overtone singing bowl cluster
      const harmonics = [
        { freq: baseFreq * 1.0, type: 'sine' as OscillatorType, gain: 0.65 },
        { freq: baseFreq * 2.0, type: 'sine' as OscillatorType, gain: 0.35 },
        { freq: baseFreq * 3.0, type: 'sine' as OscillatorType, gain: 0.22 },
        { freq: baseFreq * 4.0, type: 'sine' as OscillatorType, gain: 0.12 },
        { freq: baseFreq * 5.0, type: 'triangle' as OscillatorType, gain: 0.08 },
        // Subtle Tibetan singing bowl high shimmer (6.02x harmonic beat)
        { freq: baseFreq * 6.02, type: 'sine' as OscillatorType, gain: 0.04 },
      ];

      const oscNodes: OscillatorNode[] = [];
      const gainNodes: GainNode[] = [];
      const filterNodes: BiquadFilterNode[] = [];

      // Dynamic Formant Filter: "Oooo" (~520Hz) -> smoothly glide to nasal "Mmmm" (~260Hz)
      const formantFilter = ctx.createBiquadFilter();
      formantFilter.type = 'lowpass';
      formantFilter.frequency.setValueAtTime(520, now);
      formantFilter.Q.setValueAtTime(2.2, now);
      formantFilter.frequency.exponentialRampToValueAtTime(260, now + 3.2);

      // Subtle diaphragmatic LFO (0.42 Hz subtle frequency vibrato)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.42, now);
      lfoGain.gain.setValueAtTime(1.6, now);
      lfo.connect(lfoGain);

      lfo.start(now);
      lfo.stop(now + totalDuration);

      harmonics.forEach((h) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();

        osc.type = h.type;
        osc.frequency.setValueAtTime(h.freq, now);

        // Apply natural vibrato to fundamental & lower harmonics
        if (h.freq <= baseFreq * 2.1) {
          lfoGain.connect(osc.frequency);
        }

        g.gain.setValueAtTime(h.gain, now);

        osc.connect(g);
        g.connect(formantFilter);

        osc.start(now);
        osc.stop(now + totalDuration);

        oscNodes.push(osc);
        gainNodes.push(g);
      });

      formantFilter.connect(masterGain);
      filterNodes.push(formantFilter);

      this.currentNodes = {
        oscillators: [...oscNodes, lfo],
        gains: [...gainNodes, masterGain, lfoGain],
        filters: filterNodes,
      };

      // Set timeout to cleanly end chant after duration
      if (this.endTimer) {
        clearTimeout(this.endTimer);
      }

      this.endTimer = setTimeout(() => {
        if (this.currentPlayId === playId && this.isPlaying) {
          this.stop(true);
        }
      }, totalDuration * 1000);

      return true;
    } catch (err) {
      console.warn('[VedicAudio] Synthesis error:', err);
      this.isPlaying = false;
      return false;
    }
  }

  /**
   * Cleanly stop audio playback and release active sound nodes
   */
  public stop(triggerCallback: boolean = true) {
    this.isPlaying = false;
    this.pendingAutoplayChant = false;

    if (this.endTimer) {
      clearTimeout(this.endTimer);
      this.endTimer = null;
    }

    if (this.currentNodes) {
      const nodes = this.currentNodes;
      this.currentNodes = null;

      nodes.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore if already stopped
        }
      });

      nodes.gains.forEach((g) => {
        try {
          g.disconnect();
        } catch {
          // Ignore
        }
      });

      nodes.filters.forEach((f) => {
        try {
          f.disconnect();
        } catch {
          // Ignore
        }
      });
    }

    if (triggerCallback && this.onEndedCallback) {
      const callback = this.onEndedCallback;
      this.onEndedCallback = null;
      callback();
    } else if (!triggerCallback) {
      this.onEndedCallback = null;
    }
  }
}

export const vedicAudio = new VedicAudioManager();

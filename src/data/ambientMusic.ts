/**
 * Procedural Meditative Web Audio Soundscape Engine for Ratescape Academy.
 * 100% offline, zero external audio assets, soft fade-in/out, zero clicks.
 */

export type AmbientPresetId = 'calm' | 'morning' | 'deep';

export interface AmbientPreset {
  id: AmbientPresetId;
  label: { sl: string; en: string };
  subtitle: { sl: string; en: string };
  droneFreqs: number[];
  scaleFreqs: number[];
  filterHz: number;
  chimeMinMs: number;
  chimeMaxMs: number;
}

export const AMBIENT_PRESETS: AmbientPreset[] = [
  {
    id: 'calm',
    label: { sl: 'Miren fokus', en: 'Calm Focus' },
    subtitle: { sl: 'Topli akordi in nežni zvončki', en: 'Warm pads & gentle chimes' },
    // D Lydian / Major 9th meditative voicing
    droneFreqs: [146.83, 220.0, 293.66], // D3, A3, D4
    scaleFreqs: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99],
    filterHz: 780,
    chimeMinMs: 2800,
    chimeMaxMs: 5600,
  },
  {
    id: 'morning',
    label: { sl: 'Jutranji zen', en: 'Morning Zen' },
    subtitle: { sl: 'Svetla pentatonska harfa', en: 'Airy pentatonic harp' },
    // C Major 9th airy voicing
    droneFreqs: [130.81, 196.0, 261.63], // C3, G3, C4
    scaleFreqs: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
    filterHz: 940,
    chimeMinMs: 2200,
    chimeMaxMs: 4600,
  },
  {
    id: 'deep',
    label: { sl: 'Večerni tok', en: 'Deep Flow' },
    subtitle: { sl: 'Globoke pojoče posode', en: 'Deep singing bowls' },
    // Warm Fmaj7 / Dmin9 grounding drone
    droneFreqs: [110.0, 164.81, 220.0], // A2, E3, A3
    scaleFreqs: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
    filterHz: 620,
    chimeMinMs: 3600,
    chimeMaxMs: 6800,
  },
];

class MeditativeAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padBus: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private chimeTimer: number | null = null;

  private playing = false;
  private volume = 0.32;
  private presetId: AmbientPresetId = 'calm';
  private lastNoteIdx = -1;

  private getPreset(): AmbientPreset {
    return AMBIENT_PRESETS.find((p) => p.id === this.presetId) ?? AMBIENT_PRESETS[0];
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      // Gentle lush shimmer delay for singing-bowl tails
      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.value = 0.44;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.36;

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1400;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(this.masterGain);

      this.padFilter = this.ctx.createBiquadFilter();
      this.padFilter.type = 'lowpass';
      this.padFilter.frequency.value = this.getPreset().filterHz;
      this.padFilter.Q.value = 0.8;

      this.padBus = this.ctx.createGain();
      this.padBus.gain.value = 0.28;
      this.padBus.connect(this.padFilter);
      this.padFilter.connect(this.masterGain);
    }
    return this.ctx;
  }

  private stopNodes() {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    for (const osc of this.droneOscs) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    }
    this.droneOscs = [];
    if (this.lfoOsc) {
      try {
        this.lfoOsc.stop();
        this.lfoOsc.disconnect();
      } catch {
        // Ignore
      }
      this.lfoOsc = null;
    }
  }

  private startDrones() {
    if (!this.ctx || !this.padBus || !this.padFilter) return;
    this.stopNodes();
    const preset = this.getPreset();
    const now = this.ctx.currentTime;

    this.padFilter.frequency.setTargetAtTime(preset.filterHz, now, 0.8);

    // Slow breathing LFO on filter cutoff (0.075 Hz ≈ 13.3s breath cycle)
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.075;
    lfoGain.gain.value = 210;
    lfo.connect(lfoGain);
    lfoGain.connect(this.padFilter.frequency);
    lfo.start(now);
    this.lfoOsc = lfo;

    // Warm slightly detuned sine + triangle pad voices
    preset.droneFreqs.forEach((freq, idx) => {
      if (!this.ctx || !this.padBus) return;

      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.38 : idx === 1 ? 0.24 : 0.16;
      voiceGain.connect(this.padBus);

      const oscA = this.ctx.createOscillator();
      oscA.type = idx === 0 ? 'sine' : 'triangle';
      oscA.frequency.value = freq;
      oscA.detune.value = -4 + idx * 2;
      oscA.connect(voiceGain);
      oscA.start(now);

      const oscB = this.ctx.createOscillator();
      oscB.type = 'sine';
      oscB.frequency.value = freq;
      oscB.detune.value = 4 - idx * 1.5;
      oscB.connect(voiceGain);
      oscB.start(now);

      this.droneOscs.push(oscA, oscB);
    });

    this.scheduleNextChime(900);
  }

  private triggerChime() {
    if (!this.playing || !this.ctx || !this.masterGain || !this.delayNode) return;
    const preset = this.getPreset();
    const notes = preset.scaleFreqs;
    let idx = Math.floor(Math.random() * notes.length);
    if (idx === this.lastNoteIdx) {
      idx = (idx + 2) % notes.length;
    }
    this.lastNoteIdx = idx;

    const freq = notes[idx];
    const now = this.ctx.currentTime;

    // Soft singing-bowl fundamental + subtle 2nd harmonic overtone
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.14;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.6);

    osc1.connect(env);
    osc2.connect(harmGain);
    harmGain.connect(env);

    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 4.8);
    osc2.stop(now + 4.8);
  }

  private scheduleNextChime(initialDelayMs?: number) {
    if (!this.playing) return;
    const preset = this.getPreset();
    const delay =
      initialDelayMs ??
      preset.chimeMinMs + Math.random() * (preset.chimeMaxMs - preset.chimeMinMs);
    this.chimeTimer = window.setTimeout(() => {
      if (!this.playing) return;
      this.triggerChime();
      this.scheduleNextChime();
    }, delay);
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.playing = true;
    this.startDrones();
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.1);
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.7);
    window.setTimeout(() => {
      if (!this.playing) {
        this.stopNodes();
      }
    }, 760);
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0.02, Math.min(0.85, v));
    if (this.playing && this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.15);
    }
  }

  public setPreset(id: AmbientPresetId): void {
    if (this.presetId === id) return;
    this.presetId = id;
    if (this.playing && this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(0.02, now, 0.25);
      window.setTimeout(() => {
        if (!this.playing || !this.ctx || !this.masterGain) return;
        this.startDrones();
        this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.6);
      }, 420);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const ambientMusic = new MeditativeAudioEngine();

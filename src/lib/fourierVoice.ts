import type { Epicycle } from "@/lib/fourier";

/*
 * The hero's circles as sound. A circle that turns k times per drawing plays
 * the k-th harmonic of a base note, and its radius sets that harmonic's
 * volume: additive synthesis, the audio twin of drawing with epicycles.
 * Web Audio's PeriodicWave takes exactly these Fourier coefficients.
 *
 * Counter-clockwise circles (k > 0) play on the right, clockwise ones
 * (k < 0) on the left.
 */

/** A3. Harmonics above the audible range are dropped by the browser. */
const BASE_HZ = 220;
const VOLUME = 0.12;
const FADE_S = 0.25;

type Side = { osc: OscillatorNode; gain: GainNode };

export class FourierVoice {
  private ctx: AudioContext;
  private master: GainNode;
  private sides: Record<"left" | "right", Side>;
  private stopTimer: ReturnType<typeof setTimeout> | null = null;

  /** Create only inside a click or key handler: browsers need a gesture. */
  constructor() {
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    const side = (pan: number): Side => {
      const osc = this.ctx.createOscillator();
      osc.frequency.value = BASE_HZ;
      const gain = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = pan;
      osc.connect(gain).connect(panner).connect(this.master);
      osc.start();
      return { osc, gain };
    };
    this.sides = { left: side(-0.6), right: side(0.6) };
  }

  /** Use the `count` biggest circles as the sound's harmonics. */
  setCircles(cycles: Epicycle[], count: number) {
    const used = cycles.slice(0, count).filter((c) => c.freq !== 0);
    // Scale by the total radius so the loudest possible peak stays at 1.
    const total = used.reduce((sum, c) => sum + c.amp, 0) || 1;

    for (const [name, sign] of [
      ["right", 1],
      ["left", -1],
    ] as const) {
      const mine = used.filter((c) => Math.sign(c.freq) === sign);
      const { osc, gain } = this.sides[name];
      if (!mine.length) {
        gain.gain.value = 0;
        continue;
      }
      const size = Math.max(...mine.map((c) => Math.abs(c.freq))) + 1;
      const real = new Float32Array(size);
      const imag = new Float32Array(size);
      for (const c of mine) {
        const k = Math.abs(c.freq);
        // a·cos(kt + φ) = a·cosφ·cos(kt) − a·sinφ·sin(kt)
        real[k] += (c.amp / total) * Math.cos(c.phase);
        imag[k] -= (c.amp / total) * Math.sin(c.phase);
      }
      osc.setPeriodicWave(
        this.ctx.createPeriodicWave(real, imag, { disableNormalization: true }),
      );
      gain.gain.value = 1;
    }
  }

  /** Fade in and keep playing until stop(). */
  start() {
    if (this.stopTimer) clearTimeout(this.stopTimer);
    this.stopTimer = null;
    void this.ctx.resume();
    this.fadeTo(VOLUME);
  }

  stop() {
    this.fadeTo(0);
  }

  /** Play briefly, e.g. to hear a new number of circles. */
  preview(ms = 900) {
    this.start();
    this.stopTimer = setTimeout(() => this.stop(), ms);
  }

  dispose() {
    if (this.stopTimer) clearTimeout(this.stopTimer);
    void this.ctx.close();
  }

  private fadeTo(value: number) {
    const now = this.ctx.currentTime;
    const g = this.master.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(value, now + FADE_S);
  }
}

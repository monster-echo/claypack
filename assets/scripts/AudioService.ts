import { MaterialSfx } from './types';

/** Lightweight procedural WebAudio tactile SFX for clay, glass, wood, and fabric pieces. */
export class AudioService {
    private static ctx: AudioContext | null = null;
    public static muted = false;

    private static getCtx(): AudioContext | null {
        if (this.muted || typeof window === 'undefined') return null;
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return null;
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return this.ctx;
    }

    public static playPickup(): void {
        this.tone(360, 520, 0.06, 'sine', 0.14);
    }

    public static playRotate(): void {
        this.tone(540, 680, 0.05, 'triangle', 0.12);
    }

    public static playSnap(material: MaterialSfx, combo = 0): void {
        // Rising C-major pentatonic chime layered on top of tactile material pop for addictive combo flow!
        const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
        const chimeFreq = scale[Math.min(combo, scale.length - 1)];
        if (material === 'glass') {
            this.tone(1080 + combo * 60, 1340 + combo * 60, 0.08, 'sine', 0.12);
        } else if (material === 'wood') {
            this.tone(260, 180, 0.07, 'triangle', 0.15);
        } else if (material === 'fabric') {
            this.tone(210, 155, 0.08, 'sine', 0.13);
        } else {
            this.tone(380, 560, 0.06, 'sine', 0.13);
        }
        if (combo > 0) {
            this.tone(chimeFreq, chimeFreq * 1.015, 0.14, 'triangle', 0.13);
        }
    }

    public static playReject(): void {
        this.tone(190, 130, 0.09, 'sine', 0.14);
    }

    public static playWin(): void {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
            setTimeout(() => this.tone(freq, freq * 1.02, 0.18, 'triangle', 0.14), i * 85);
        });
    }

    private static tone(startFreq: number, endFreq: number, dur: number, type: OscillatorType, gainVal: number): void {
        const ctx = this.getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.01);
    }
}

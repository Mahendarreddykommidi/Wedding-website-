// Gentle Web Audio synthesized Carnatic-inspired tanpura & flute chime ambience
// No external audio CDN files required (zero broken audio links in offline/sandboxed environments)

class WeddingAmbiencePlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: number | null = null;
  private masterGain: GainNode | null = null;

  public start(): boolean {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 1.2);
    this.masterGain.connect(this.ctx.destination);

    // Mohanam / Kalyani pentatonic wedding scale frequencies (Sa, Ri2, Ga3, Pa, Dha2, Sa')
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    const playNote = () => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      // Gentle sine/triangle blend for soft bansuri / bell chime feel
      osc.type = step % 2 === 0 ? 'sine' : 'triangle';
      const freq = notes[(step * 2 + (step % 3)) % notes.length];
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.5);
      step += 1;
    };

    this.isPlaying = true;
    playNote();
    this.intervalId = window.setInterval(playNote, 1800);
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    }
  }
}

export const weddingAudio = new WeddingAmbiencePlayer();

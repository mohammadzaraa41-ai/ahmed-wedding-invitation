import { weddingConfig } from '../data/weddingConfig';

type Listener = (playing: boolean) => void;

/**
 * Background music player backed by a real audio file.
 * Never auto-plays: play() must be called from a user gesture (tap / click / pointerup).
 */
class MusicPlayer {
  private readonly src: string;
  private readonly targetVolume: number;
  private readonly startAtSeconds: number;
  private audio: HTMLAudioElement | null = null;
  private fadeFrame: number | null = null;
  private playing = false;
  private initializedPosition = false;
  private listeners = new Set<Listener>();

  constructor(src: string, targetVolume: number, startAtSeconds = 0) {
    this.src = src;
    this.targetVolume = targetVolume;
    this.startAtSeconds = startAtSeconds;
  }

  public preload(): void {
    this.ensure();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public play(): void {
    const audio = this.ensure();
    this.cancelFade();
    if (!this.initializedPosition) {
      this.seekToStart(audio);
      this.initializedPosition = true;
    }
    audio.volume = 0;
    this.setPlaying(true);
    const attempt = audio.play();
    if (attempt) {
      attempt.catch(() => this.setPlaying(false));
    }
    this.fadeTo(this.targetVolume, 1800);
  }

  public pause(): void {
    const audio = this.audio;
    if (!audio) return;
    this.setPlaying(false);
    this.fadeTo(0, 450, () => audio.pause());
  }

  public toggle(): void {
    if (this.playing) this.pause();
    else this.play();
  }

  private seekToStart(audio: HTMLAudioElement): void {
    if (this.startAtSeconds <= 0) return;
    const apply = () => {
      try {
        audio.currentTime = this.startAtSeconds;
      } catch {
        // Ignore if media is not seekable yet
      }
    };
    if (audio.readyState >= 1) {
      apply();
    } else {
      audio.addEventListener('loadedmetadata', apply, { once: true });
    }
  }

  private ensure(): HTMLAudioElement {
    if (!this.audio) {
      const audio = new Audio(this.src);
      audio.preload = 'auto';
      audio.volume = 0;
      // Loop back to startAtSeconds rather than 0:00
      audio.addEventListener('ended', () => {
        if (!this.playing) return;
        this.seekToStart(audio);
        void audio.play().catch(() => this.setPlaying(false));
      });
      this.audio = audio;
    }
    return this.audio;
  }

  private setPlaying(next: boolean): void {
    this.playing = next;
    this.listeners.forEach((listener) => listener(next));
  }

  private fadeTo(target: number, durationMs: number, onDone?: () => void): void {
    const audio = this.audio;
    if (!audio) return;
    this.cancelFade();
    const from = audio.volume;
    const startedAt = performance.now();

    const step = () => {
      const progress = Math.min(1, (performance.now() - startedAt) / durationMs);
      audio.volume = from + (target - from) * progress;
      if (progress < 1) {
        this.fadeFrame = requestAnimationFrame(step);
      } else {
        this.fadeFrame = null;
        onDone?.();
      }
    };
    this.fadeFrame = requestAnimationFrame(step);
  }

  private cancelFade(): void {
    if (this.fadeFrame !== null) {
      cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame = null;
    }
  }
}

export const music = new MusicPlayer(
  weddingConfig.music.src,
  weddingConfig.music.volume,
  weddingConfig.music.startAtSeconds
);

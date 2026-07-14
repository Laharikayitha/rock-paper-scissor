import { audioManifest, type AudioEventName } from './audioManifest';

export class AudioManager {
  private unlocked = false;
  private audioContext: AudioContext | null = null;
  private activeClips = new Set<HTMLAudioElement>();

  constructor(basePath = '/') {
    this.basePath = basePath;
  }

  private readonly basePath: string;

  async preload(eventName: AudioEventName): Promise<void> {
    const assetPath = this.resolvePath(audioManifest[eventName]);
    if (!assetPath) {
      return;
    }

    const audio = new Audio(assetPath);
    audio.preload = 'auto';
    audio.load();
    this.activeClips.add(audio);
    audio.addEventListener('error', () => this.activeClips.delete(audio), { once: true });
  }

  async unlock(): Promise<void> {
    if (this.unlocked) {
      return;
    }

    if (typeof window === 'undefined') {
      this.unlocked = true;
      return;
    }

    try {
      this.audioContext ??= new window.AudioContext();
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
      this.unlocked = true;
    } catch {
      this.unlocked = true;
    }
  }

  async play(eventName: AudioEventName): Promise<void> {
    if (typeof window === 'undefined') {
      return;
    }

    await this.unlock();
    const assetPath = this.resolvePath(audioManifest[eventName]);
    if (!assetPath) {
      return;
    }

    try {
      const audio = new Audio(assetPath);
      this.activeClips.add(audio);
      audio.addEventListener('ended', () => this.activeClips.delete(audio), { once: true });
      audio.addEventListener('error', () => this.activeClips.delete(audio), { once: true });
      await audio.play();
    } catch {
      // Fail silently to preserve gameplay.
    }
  }

  stop(eventName?: AudioEventName): void {
    for (const clip of Array.from(this.activeClips)) {
      if (!eventName || clip.src.includes(eventName)) {
        clip.pause();
        clip.currentTime = 0;
        this.activeClips.delete(clip);
      }
    }
  }

  stopAll(): void {
    for (const clip of Array.from(this.activeClips)) {
      clip.pause();
      clip.currentTime = 0;
      this.activeClips.delete(clip);
    }
  }

  cleanup(): void {
    this.stopAll();
    void this.audioContext?.close();
    this.audioContext = null;
  }

  private resolvePath(path: string): string | null {
    if (!path) {
      return null;
    }

    return `${this.basePath}${path.replace(/^\//, '')}`;
  }
}

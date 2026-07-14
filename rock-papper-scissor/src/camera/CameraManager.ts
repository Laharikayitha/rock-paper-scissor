export class CameraManager {
  private stream: MediaStream | null = null;

  async start(videoElement: HTMLVideoElement): Promise<void> {
    this.stop();

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'user',
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    videoElement.srcObject = this.stream;
    await videoElement.play();
  }

  stop(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
  }

  isActive(): boolean {
    return this.stream !== null && this.stream.active;
  }
}

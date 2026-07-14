import { FilesetResolver, GestureRecognizer, type GestureRecognizerResult } from '@mediapipe/tasks-vision';

const WASM_PATH = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm';
const MODEL_PATH =
  'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/latest/gesture_recognizer.task';

let sharedInstance: GestureRecognizerService | null = null;

export class GestureRecognizerService {
  private recognizer: GestureRecognizer | null = null;
  private initPromise: Promise<void> | null = null;

  static getInstance(): GestureRecognizerService {
    if (!sharedInstance) {
      sharedInstance = new GestureRecognizerService();
    }
    return sharedInstance;
  }

  async init(): Promise<void> {
    if (this.recognizer) {
      return;
    }

    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks(WASM_PATH);
      this.recognizer = await GestureRecognizer.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: MODEL_PATH,
        },
        runningMode: 'VIDEO',
        numHands: 1,
      });
    })();

    return this.initPromise;
  }

  recognize(video: HTMLVideoElement, timestamp: number): GestureRecognizerResult | null {
    if (!this.recognizer || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      return null;
    }

    return this.recognizer.recognizeForVideo(video, timestamp);
  }

  close(): void {
    this.recognizer?.close();
    this.recognizer = null;
    this.initPromise = null;
    sharedInstance = null;
  }
}

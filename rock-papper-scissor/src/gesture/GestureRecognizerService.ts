import { GestureRecognizer } from '@mediapipe/tasks-vision';

export class GestureRecognizerService {
  protected recognizer: GestureRecognizer | null = null;

  async init(): Promise<void> {
    // Initializer placeholder
  }
}

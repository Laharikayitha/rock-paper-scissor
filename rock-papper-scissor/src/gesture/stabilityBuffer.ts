import type { GestureType } from './gestureTypes';

export class StabilityBuffer {
  private buffer: GestureType[] = [];

  constructor(size: number) {
    this.size = size;
  }

  private readonly size: number;

  add(gesture: GestureType) {
    this.buffer.push(gesture);
    if (this.buffer.length > this.size) {
      this.buffer.shift();
    }
  }

  getStableGesture(): GestureType {
    if (this.buffer.length === 0) {
      return 'unknown';
    }

    const counts = this.buffer.reduce<Record<GestureType, number>>((accumulator, gesture) => {
      accumulator[gesture] = (accumulator[gesture] ?? 0) + 1;
      return accumulator;
    }, { rock: 0, paper: 0, scissors: 0, unknown: 0 });

    const dominantGesture = (Object.entries(counts) as Array<[GestureType, number]>).sort((left, right) => right[1] - left[1])[0];
    return dominantGesture?.[1] ? dominantGesture[0] : 'unknown';
  }
}

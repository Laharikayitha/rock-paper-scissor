import type { GestureType } from './gestureTypes';

export const mapGesture = (mediapipeLabel: string): GestureType => {
  switch (mediapipeLabel) {
    case 'Closed_Fist':
      return 'rock';
    case 'Open_Palm':
      return 'paper';
    case 'Victory':
      return 'scissors';
    default:
      return 'unknown';
  }
};

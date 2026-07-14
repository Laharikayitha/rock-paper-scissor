export type AudioEventName =
  | 'welcome'
  | 'introduction'
  | 'countdown1'
  | 'countdown2'
  | 'countdown3'
  | 'go'
  | 'playerRoundWin'
  | 'buddyRoundWin'
  | 'draw'
  | 'moveNotDetected'
  | 'playerMatchWin'
  | 'buddyMatchWin';

export const audioManifest: Record<AudioEventName, string> = {
  welcome: '/audio/welcome.mp3',
  introduction: '/audio/introduction.mp3',
  countdown1: '/audio/countdown1.mp3',
  countdown2: '/audio/countdown2.mp3',
  countdown3: '/audio/countdown3.mp3',
  go: '/audio/go.mp3',
  playerRoundWin: '/audio/player-round-win.mp3',
  buddyRoundWin: '/audio/buddy-round-win.mp3',
  draw: '/audio/draw.mp3',
  moveNotDetected: '/audio/move-not-detected.mp3',
  playerMatchWin: '/audio/player-match-win.mp3',
  buddyMatchWin: '/audio/buddy-match-win.mp3',
};

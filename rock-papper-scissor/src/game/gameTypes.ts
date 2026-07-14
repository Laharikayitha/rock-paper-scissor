export type GameStateName =
  | 'idle'
  | 'cameraSetup'
  | 'cameraReady'
  | 'waitingForStart'
  | 'matchIntro'
  | 'roundReady'
  | 'countdown'
  | 'capture'
  | 'reveal'
  | 'roundResult'
  | 'matchResult'
  | 'reward'
  | 'error';

export type Move = 'rock' | 'paper' | 'scissors';
export type RoundResult = 'playerWin' | 'buddyWin' | 'draw';
export type MatchWinner = 'player' | 'buddy' | null;

export interface GameState {
  currentState: GameStateName;
  playerScore: number;
  buddyScore: number;
  roundNumber: number;
  buddyMove: Move | null;
  playerMove: Move | null;
  roundResult: RoundResult | null;
  matchWinner: MatchWinner | null;
  errorMessage: string | null;
}

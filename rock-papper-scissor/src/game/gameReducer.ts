import type { GameState, Move, RoundResult, GameStateName } from './gameTypes';
import { determineRoundResult, determineMatchWinner } from './gameEngine';
import { gameConfig } from './gameConfig';

export type GameAction =
  | { type: 'INITIALIZE_CAMERA' }
  | { type: 'CAMERA_SETUP_SUCCESS' }
  | { type: 'SET_HAND_DETECTION'; payload: { hasHand: boolean } }
  | { type: 'START_MATCH' }
  | { type: 'FINISH_MATCH_INTRO' }
  | { type: 'PREPARE_ROUND' }
  | { type: 'COMMIT_BUDDY_MOVE'; payload: { move: Move } }
  | { type: 'START_COUNTDOWN' }
  | { type: 'START_CAPTURE' }
  | { type: 'CAPTURE_PLAYER_MOVE'; payload: { move: Move | null } }
  | { type: 'RESOLVE_ROUND' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'SET_ERROR'; payload: { message: string } }
  | { type: 'CLAIM_REWARD' }
  | { type: 'RESET' };

export const initialState: GameState = {
  currentState: 'idle',
  playerScore: 0,
  buddyScore: 0,
  roundNumber: 1,
  buddyMove: null,
  playerMove: null,
  roundResult: null,
  matchWinner: null,
  errorMessage: null,
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'INITIALIZE_CAMERA':
      return {
        ...state,
        currentState: 'cameraSetup',
        errorMessage: null,
      };

    case 'CAMERA_SETUP_SUCCESS':
      return {
        ...state,
        currentState: 'cameraReady',
      };

    case 'SET_HAND_DETECTION':
      if (state.currentState === 'cameraReady' && action.payload.hasHand) {
        return {
          ...state,
          currentState: 'waitingForStart',
        };
      }
      if (state.currentState === 'waitingForStart' && !action.payload.hasHand) {
        return {
          ...state,
          currentState: 'cameraReady',
        };
      }
      return state;

    case 'START_MATCH':
      return {
        ...state,
        currentState: 'matchIntro',
        playerScore: 0,
        buddyScore: 0,
        roundNumber: 1,
        buddyMove: null,
        playerMove: null,
        roundResult: null,
        matchWinner: null,
      };

    case 'FINISH_MATCH_INTRO':
      return {
        ...state,
        currentState: 'roundReady',
      };

    case 'PREPARE_ROUND': {
      // If we just finished a round and it was NOT a draw, we increment the round number.
      // If the match just started (roundResult is null), we keep roundNumber as 1.
      const shouldIncrementRound = state.roundResult !== null && state.roundResult !== 'draw';
      return {
        ...state,
        currentState: 'roundReady',
        roundNumber: shouldIncrementRound ? state.roundNumber + 1 : state.roundNumber,
        buddyMove: null,
        playerMove: null,
        roundResult: null,
      };
    }

    case 'COMMIT_BUDDY_MOVE':
      // Buddy's move can only be committed if we are in roundReady state
      if (state.currentState === 'roundReady') {
        return {
          ...state,
          buddyMove: action.payload.move,
        };
      }
      return state;

    case 'START_COUNTDOWN':
      return {
        ...state,
        currentState: 'countdown',
      };

    case 'START_CAPTURE':
      return {
        ...state,
        currentState: 'capture',
      };

    case 'CAPTURE_PLAYER_MOVE':
      return {
        ...state,
        currentState: 'reveal',
        playerMove: action.payload.move,
      };

    case 'RESOLVE_ROUND': {
      if (state.currentState !== 'reveal') {
        return state;
      }

      // Check logic if no player move was captured
      let roundResult: RoundResult = 'draw';
      let newPlayerScore = state.playerScore;
      let newBuddyScore = state.buddyScore;

      if (state.playerMove && state.buddyMove) {
        roundResult = determineRoundResult(state.playerMove, state.buddyMove);
        if (roundResult === 'playerWin') {
          newPlayerScore += 1;
        } else if (roundResult === 'buddyWin') {
          newBuddyScore += 1;
        }
      }

      const matchWinner = determineMatchWinner(newPlayerScore, newBuddyScore, gameConfig.maxWins);
      const nextState: GameStateName = matchWinner ? 'matchResult' : 'roundResult';

      return {
        ...state,
        currentState: nextState,
        playerScore: newPlayerScore,
        buddyScore: newBuddyScore,
        roundResult,
        matchWinner,
      };
    }

    case 'PLAY_AGAIN':
      return {
        ...state,
        currentState: 'roundReady',
        playerScore: 0,
        buddyScore: 0,
        roundNumber: 1,
        buddyMove: null,
        playerMove: null,
        roundResult: null,
        matchWinner: null,
      };

    case 'CLAIM_REWARD':
      if (state.currentState === 'matchResult' && state.matchWinner === 'player') {
        return {
          ...state,
          currentState: 'reward',
        };
      }
      return state;

    case 'SET_ERROR':
      return {
        ...state,
        currentState: 'error',
        errorMessage: action.payload.message,
      };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
};

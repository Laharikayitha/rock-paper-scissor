import { describe, it, expect } from 'vitest';
import { determineRoundResult, generateBuddyMove } from './gameEngine';
import { gameReducer, initialState } from './gameReducer';
import type { GameState, Move } from './gameTypes';

describe('Nutri Delight virtual RPS Game Engine tests', () => {
  // 1. Rock Paper Scissors winner matrix
  describe('RPS Winner Matrix', () => {
    it('handles Rock beats Scissors', () => {
      expect(determineRoundResult('rock', 'scissors')).toBe('playerWin');
      expect(determineRoundResult('scissors', 'rock')).toBe('buddyWin');
    });

    it('handles Scissors beats Paper', () => {
      expect(determineRoundResult('scissors', 'paper')).toBe('playerWin');
      expect(determineRoundResult('paper', 'scissors')).toBe('buddyWin');
    });

    it('handles Paper beats Rock', () => {
      expect(determineRoundResult('paper', 'rock')).toBe('playerWin');
      expect(determineRoundResult('rock', 'paper')).toBe('buddyWin');
    });

    it('handles draws', () => {
      expect(determineRoundResult('rock', 'rock')).toBe('draw');
      expect(determineRoundResult('paper', 'paper')).toBe('draw');
      expect(determineRoundResult('scissors', 'scissors')).toBe('draw');
    });
  });

  // 2. Buddy move generation
  describe('Buddy Move Generation', () => {
    it('generates a valid move', () => {
      const move = generateBuddyMove();
      expect(['rock', 'paper', 'scissors']).toContain(move);
    });

    it('generates move randomly', () => {
      const generated = new Set<Move>();
      for (let i = 0; i < 100; i++) {
        generated.add(generateBuddyMove());
      }
      // Over 100 iterations, we expect to see rock, paper, and scissors
      expect(generated.size).toBe(3);
    });
  });

  // 3. Reducer state transitions
  describe('Game Reducer State Transitions', () => {
    it('initializes and configures camera', () => {
      let state = gameReducer(initialState, { type: 'INITIALIZE_CAMERA' });
      expect(state.currentState).toBe('cameraSetup');

      state = gameReducer(state, { type: 'CAMERA_SETUP_SUCCESS' });
      expect(state.currentState).toBe('cameraReady');
    });

    it('handles hand detection changes', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'cameraReady',
      };

      state = gameReducer(state, { type: 'SET_HAND_DETECTION', payload: { hasHand: true } });
      expect(state.currentState).toBe('waitingForStart');

      state = gameReducer(state, { type: 'SET_HAND_DETECTION', payload: { hasHand: false } });
      expect(state.currentState).toBe('cameraReady');
    });

    it('starts match and round flow', () => {
      let state = gameReducer(initialState, { type: 'START_MATCH' });
      expect(state.currentState).toBe('matchIntro');
      expect(state.playerScore).toBe(0);
      expect(state.buddyScore).toBe(0);
      expect(state.roundNumber).toBe(1);

      state = gameReducer(state, { type: 'FINISH_MATCH_INTRO' });
      expect(state.currentState).toBe('roundReady');
    });

    it('keeps Buddy move committed and unmodified after player move capture', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'roundReady',
        roundNumber: 1,
      };

      // 1. Generate and commit Buddy move
      const committedBuddyMove: Move = 'rock';
      state = gameReducer(state, { type: 'COMMIT_BUDDY_MOVE', payload: { move: committedBuddyMove } });
      expect(state.buddyMove).toBe(committedBuddyMove);

      // 2. Start countdown and capture
      state = gameReducer(state, { type: 'START_COUNTDOWN' });
      expect(state.currentState).toBe('countdown');
      expect(state.buddyMove).toBe(committedBuddyMove); // Remains rock

      state = gameReducer(state, { type: 'START_CAPTURE' });
      expect(state.currentState).toBe('capture');
      expect(state.buddyMove).toBe(committedBuddyMove); // Remains rock

      // 3. Capture player's move
      state = gameReducer(state, { type: 'CAPTURE_PLAYER_MOVE', payload: { move: 'scissors' } });
      expect(state.currentState).toBe('reveal');
      expect(state.playerMove).toBe('scissors');
      expect(state.buddyMove).toBe(committedBuddyMove); // Remains rock! Unchanged by player move capture!
    });

    it('resolves round with player win', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'reveal',
        roundNumber: 1,
        buddyMove: 'scissors',
        playerMove: 'rock',
      };

      state = gameReducer(state, { type: 'RESOLVE_ROUND' });
      expect(state.currentState).toBe('roundResult');
      expect(state.roundResult).toBe('playerWin');
      expect(state.playerScore).toBe(1);
      expect(state.buddyScore).toBe(0);
      expect(state.matchWinner).toBeNull();
    });

    it('resolves round with draw and replay behavior', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'reveal',
        roundNumber: 1,
        buddyMove: 'paper',
        playerMove: 'paper',
      };

      // Resolve round -> draw
      state = gameReducer(state, { type: 'RESOLVE_ROUND' });
      expect(state.currentState).toBe('roundResult');
      expect(state.roundResult).toBe('draw');
      expect(state.playerScore).toBe(0);
      expect(state.buddyScore).toBe(0);

      // Prepare next round -> should stay at round 1 since draw is replayed
      state = gameReducer(state, { type: 'PREPARE_ROUND' });
      expect(state.currentState).toBe('roundReady');
      expect(state.roundNumber).toBe(1);
      expect(state.buddyMove).toBeNull();
      expect(state.playerMove).toBeNull();
      expect(state.roundResult).toBeNull();
    });

    it('resolves round with consecutive wins and detects first-to-2 match completion', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'reveal',
        roundNumber: 1,
        playerScore: 1,
        buddyScore: 0,
        buddyMove: 'scissors',
        playerMove: 'rock', // player wins round -> score becomes 2
      };

      // Resolve round -> match finishes since player reached 2 wins
      state = gameReducer(state, { type: 'RESOLVE_ROUND' });
      expect(state.currentState).toBe('matchResult');
      expect(state.playerScore).toBe(2);
      expect(state.matchWinner).toBe('player');

      // Claim reward transition works
      state = gameReducer(state, { type: 'CLAIM_REWARD' });
      expect(state.currentState).toBe('reward');
    });

    it('resets score and state on PLAY_AGAIN', () => {
      let state: GameState = {
        ...initialState,
        currentState: 'matchResult',
        playerScore: 2,
        buddyScore: 0,
        matchWinner: 'player',
      };

      state = gameReducer(state, { type: 'PLAY_AGAIN' });
      expect(state.currentState).toBe('roundReady');
      expect(state.playerScore).toBe(0);
      expect(state.buddyScore).toBe(0);
      expect(state.roundNumber).toBe(1);
      expect(state.buddyMove).toBeNull();
      expect(state.playerMove).toBeNull();
      expect(state.matchWinner).toBeNull();
    });
  });
});

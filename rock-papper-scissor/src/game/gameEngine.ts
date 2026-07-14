import type { Move, RoundResult, MatchWinner } from './gameTypes';

/**
 * Determines the winner of a single round based on standard Rock Paper Scissors rules.
 */
export function determineRoundResult(playerMove: Move, buddyMove: Move): RoundResult {
  if (playerMove === buddyMove) {
    return 'draw';
  }

  if (
    (playerMove === 'rock' && buddyMove === 'scissors') ||
    (playerMove === 'scissors' && buddyMove === 'paper') ||
    (playerMove === 'paper' && buddyMove === 'rock')
  ) {
    return 'playerWin';
  }

  return 'buddyWin';
}

/**
 * Checks if a player or Buddy has won the match by reaching the max required wins.
 */
export function determineMatchWinner(
  playerScore: number,
  buddyScore: number,
  maxWins: number
): MatchWinner {
  if (playerScore >= maxWins) {
    return 'player';
  }
  if (buddyScore >= maxWins) {
    return 'buddy';
  }
  return null;
}

/**
 * Randomly generates Buddy's move.
 */
export function generateBuddyMove(): Move {
  const moves: Move[] = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * moves.length);
  return moves[randomIndex];
}

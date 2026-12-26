import { DRAW, EMPTY, LOSS, WIN } from '../types'
import type { Board, Player } from '../types'
import { win } from './win'
import { isFull } from './isFull'

// Scores the board for maxPlayer, assuming both players play perfectly.
// Depth (moves made so far in the search) makes fast wins and slow losses score higher.
export function minimax(
  board: Board,
  depth: number,
  isMax: boolean,
  maxPlayer: Player,
  minPlayer: Player,
): number {
  const winner = win(board)
  if (winner === maxPlayer) return WIN - depth
  if (winner === minPlayer) return LOSS + depth
  if (isFull(board)) return DRAW

  let score = isMax ? -Infinity : Infinity

  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[0].length; j++) {
      if (board[i][j] !== EMPTY) continue

      board[i][j] = isMax ? maxPlayer : minPlayer
      const val = minimax(board, depth + 1, !isMax, maxPlayer, minPlayer)
      board[i][j] = EMPTY

      score = isMax ? Math.max(score, val) : Math.min(score, val)
    }
  }

  return score
}

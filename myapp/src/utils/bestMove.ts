import { EMPTY } from '../types'
import type { Board, Move, Player } from '../types'
import { minimax } from './minimax'

// Returns the move with the best minimax score, or null if the board is full
export function bestMove(board: Board, player: Player, opponent: Player): Move | null {
  const next = board.map((row) => [...row])
  let best: Move | null = null
  let bestScore = -Infinity

  for (let i = 0; i < next.length; i++) {
    for (let j = 0; j < next[0].length; j++) {
      if (next[i][j] !== EMPTY) continue

      next[i][j] = player
      const score = minimax(next, 0, false, player, opponent)
      next[i][j] = EMPTY

      if (score > bestScore) {
        bestScore = score
        best = [i, j]
      }
    }
  }

  return best
}

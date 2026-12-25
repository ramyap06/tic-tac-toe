import { EMPTY, LOSS } from '../types'
import type { Board, Move, Player } from '../types'
import { minimax } from './minimax'

// Returns the first move that doesn't lose, or the first open cell if they all do.
// Returns null if the board is full.
export function firstBestMove(board: Board, player: Player, opponent: Player): Move | null {
  const next = board.map((row) => [...row])
  let firstOpen: Move | null = null

  for (let i = 0; i < next.length; i++) {
    for (let j = 0; j < next[0].length; j++) {
      if (next[i][j] !== EMPTY) continue

      if (firstOpen === null) {
        firstOpen = [i, j]
      }
      next[i][j] = player
      const score = minimax(next, false, player, opponent)
      next[i][j] = EMPTY

      if (score > LOSS) return [i, j]
    }
  }

  return firstOpen
}

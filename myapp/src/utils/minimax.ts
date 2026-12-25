import { DRAW, EMPTY, LOSS, WIN } from '../types'
import type { Board, Player } from '../types'
import { win } from './win'
import { isFull } from './isFull'

export function minimax(board: Board, isMax: boolean, maxPlayer: Player, minPlayer: Player): number {
  const winner = win(board)
  if (winner === maxPlayer) return WIN
  if (winner === minPlayer) return LOSS
  if (isFull(board)) return DRAW

  let score = isMax ? -Infinity : Infinity

  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[0].length; j++) {
      if (board[i][j] === EMPTY) {
        board[i][j] = isMax ? maxPlayer : minPlayer

        const val = minimax(board, !isMax, maxPlayer, minPlayer)
        score = isMax ? Math.max(score, val) : Math.min(score, val)

        board[i][j] = EMPTY
      }
    }
  }

  return score
}
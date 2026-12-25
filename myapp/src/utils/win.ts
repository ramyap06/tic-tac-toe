import { EMPTY } from '../types'
import type { Board, Cell } from '../types'

// Returns the winning player, or EMPTY if no one has won
export function win(board: Board): Cell {
  for (let i = 0; i < 3; i++) {
    if (board[i][0] !== EMPTY && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
      return board[i][0]
    }

    if (board[0][i] !== EMPTY && board[0][i] === board[1][i] && board[1][i] === board[2][i]) {
      return board[0][i]
    }
  }

  if (board[0][0] !== EMPTY && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
    return board[0][0]
  }

  if (board[0][2] !== EMPTY && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
    return board[0][2]
  }

  return EMPTY
}

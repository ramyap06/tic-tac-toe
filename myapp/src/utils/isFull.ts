import { EMPTY } from '../types'
import type { Board } from '../types'

export function isFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== EMPTY))
}
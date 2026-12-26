export const EMPTY = 0
export const X = 1
export const O = 2

// Must be larger than the max search depth (8) so a slow win still beats a draw
export const WIN = 10
export const DRAW = 0
export const LOSS = -10

export type Player = typeof X | typeof O
export type Cell = Player | typeof EMPTY
export type Board = Cell[][]
export type Move = [row: number, col: number]
export type GameMode = 'one-player' | 'two-player'

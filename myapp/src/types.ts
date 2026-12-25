export const EMPTY = 0;
export const X = 1;
export const O = 2;

export const WIN = 1;
export const DRAW = 0;
export const LOSS = -1;

export type Player = typeof X | typeof O;
export type Cell = Player | typeof EMPTY;
export type Board = Cell[][];
export type Move = [row: number, col: number];
export type GameMode = 'one-player' | 'two-player';

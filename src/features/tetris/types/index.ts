export type TetrominoKey = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

export interface Position {
  x: number;
  y: number;
}

export type Cell = string | 0;

export type Board = Cell[][];

export interface Tetromino {
  shape: number[][];
  color: string;
  type: TetrominoKey;
}

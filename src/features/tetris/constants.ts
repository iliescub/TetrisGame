import { TetrominoKey } from './types';

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const EMPTY_CELL = 0 as const;

interface TetrominoDefinition {
  shape: number[][];
  color: string;
}

export const SHAPES: Record<TetrominoKey, TetrominoDefinition> = {
  I: { shape: [[1, 1, 1, 1]], color: 'bg-cyan-500' },
  O: { shape: [[1, 1], [1, 1]], color: 'bg-yellow-500' },
  T: { shape: [[0, 1, 0], [1, 1, 1]], color: 'bg-purple-500' },
  S: { shape: [[0, 1, 1], [1, 1, 0]], color: 'bg-green-500' },
  Z: { shape: [[1, 1, 0], [0, 1, 1]], color: 'bg-red-500' },
  J: { shape: [[1, 0, 0], [1, 1, 1]], color: 'bg-blue-500' },
  L: { shape: [[0, 0, 1], [1, 1, 1]], color: 'bg-orange-500' }
};

export const SHAPE_KEYS = Object.keys(SHAPES) as TetrominoKey[];

export const SCORE_TABLE = [0, 100, 300, 500, 800] as const;

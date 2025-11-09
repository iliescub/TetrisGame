import { BOARD_HEIGHT, BOARD_WIDTH, EMPTY_CELL } from '../constants';
import { Board, Cell, Position, Tetromino } from '../types';

export const createEmptyBoard = (): Board =>
  Array.from({ length: BOARD_HEIGHT }, () => Array<Cell>(BOARD_WIDTH).fill(EMPTY_CELL));

export const cloneBoard = (board: Board): Board => board.map((row) => [...row]);

export const mergePieceToBoard = (
  board: Board,
  piece: Tetromino | null,
  position: Position
): Board => {
  if (!piece) {
    return board;
  }

  const nextBoard = cloneBoard(board);

  piece.shape.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) return;
      const boardY = position.y + y;
      const boardX = position.x + x;
      if (boardY >= 0) {
        nextBoard[boardY][boardX] = piece.color;
      }
    });
  });

  return nextBoard;
};

export const getClearedBoard = (board: Board): { board: Board; linesCleared: number } => {
  let linesCleared = 0;
  const remaining = board.filter((row) => {
    const isFull = row.every((cell) => cell !== EMPTY_CELL);
    if (isFull) {
      linesCleared++;
      return false;
    }
    return true;
  });

  while (remaining.length < BOARD_HEIGHT) {
    remaining.unshift(Array<Cell>(BOARD_WIDTH).fill(EMPTY_CELL));
  }

  return { board: remaining, linesCleared };
};

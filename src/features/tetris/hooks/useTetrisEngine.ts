import { useCallback, useEffect, useMemo, useState } from 'react';

import { BOARD_HEIGHT, BOARD_WIDTH, EMPTY_CELL, SCORE_TABLE, SHAPE_KEYS, SHAPES } from '../constants';
import { Board, Position, Tetromino } from '../types';
import { createEmptyBoard, getClearedBoard, mergePieceToBoard } from '../utils/board';

const storageKey = 'tetrisHighScore';

const getRandomPiece = (): Tetromino => {
  const key = SHAPE_KEYS[Math.floor(Math.random() * SHAPE_KEYS.length)];
  const definition = SHAPES[key];
  return { ...definition, type: key };
};

export const useTetrisEngine = () => {
  const [board, setBoard] = useState<Board>(() => createEmptyBoard());
  const [currentPiece, setCurrentPiece] = useState<Tetromino | null>(null);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [nextPiece, setNextPiece] = useState<Tetromino | null>(null);
  const [highScore, setHighScore] = useState(0);
  const [bestRecord, setBestRecord] = useState(0);

  const spawnPiece = useCallback(() => {
    const piece = nextPiece ?? getRandomPiece();
    const startX = Math.floor((BOARD_WIDTH - piece.shape[0].length) / 2);
    const startPos = { x: startX, y: 0 } satisfies Position;

    setCurrentPiece(piece);
    setPosition(startPos);
    setNextPiece(getRandomPiece());

    return { piece, position: startPos };
  }, [nextPiece]);

  const checkCollision = useCallback(
    (piece: Tetromino, pos: Position, withBoard: Board = board) => {
      for (let y = 0; y < piece.shape.length; y += 1) {
        for (let x = 0; x < piece.shape[y].length; x += 1) {
          if (!piece.shape[y][x]) continue;

          const newX = pos.x + x;
          const newY = pos.y + y;

          if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
            return true;
          }

          if (newY >= 0 && withBoard[newY][newX] !== EMPTY_CELL) {
            return true;
          }
        }
      }

      return false;
    },
    [board]
  );

  const applyLineRewards = useCallback(
    (cleared: number) => {
      if (cleared === 0) return;

      setScore((prev) => prev + (SCORE_TABLE[cleared] ?? 0) * level);
      setLines((prev) => {
        const total = prev + cleared;
        const nextLevel = Math.floor(total / 10) + 1;
        setLevel(nextLevel);
        return total;
      });
    },
    [level]
  );

  const lockPiece = useCallback(
    (piece: Tetromino, pos: Position) => {
      const merged = mergePieceToBoard(board, piece, pos);
      const { board: cleanedBoard, linesCleared } = getClearedBoard(merged);

      setBoard(cleanedBoard);
      applyLineRewards(linesCleared);

      const { piece: upcomingPiece, position: nextPosition } = spawnPiece();
      if (checkCollision(upcomingPiece, nextPosition, cleanedBoard)) {
        setGameOver(true);
      }
    },
    [applyLineRewards, board, checkCollision, spawnPiece]
  );

  const moveDown = useCallback(() => {
    if (!currentPiece || gameOver || paused) return;

    setPosition((prevPos) => {
      const nextPos = { x: prevPos.x, y: prevPos.y + 1 } satisfies Position;
      if (checkCollision(currentPiece, nextPos)) {
        lockPiece(currentPiece, prevPos);
        return prevPos;
      }
      return nextPos;
    });
  }, [checkCollision, currentPiece, gameOver, lockPiece, paused]);

  const moveHorizontal = useCallback(
    (direction: number) => {
      if (!currentPiece || gameOver || paused) return;
      const nextPos = { x: position.x + direction, y: position.y } satisfies Position;
      if (!checkCollision(currentPiece, nextPos)) {
        setPosition(nextPos);
      }
    },
    [checkCollision, currentPiece, gameOver, paused, position]
  );

  const rotate = useCallback(() => {
    if (!currentPiece || gameOver || paused) return;
    const rotatedShape = currentPiece.shape[0].map((_, index) =>
      currentPiece.shape.map((row) => row[index]).reverse()
    );
    const rotatedPiece: Tetromino = { ...currentPiece, shape: rotatedShape };
    const offsets: Position[] = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: -1, y: 0 },
      { x: 2, y: 0 },
      { x: -2, y: 0 },
      { x: 0, y: -1 }
    ];

    for (const offset of offsets) {
      const candidatePos = { x: position.x + offset.x, y: position.y + offset.y } satisfies Position;
      if (!checkCollision(rotatedPiece, candidatePos)) {
        setCurrentPiece(rotatedPiece);
        setPosition(candidatePos);
        return;
      }
    }
  }, [checkCollision, currentPiece, gameOver, paused, position]);

  const hardDrop = useCallback(() => {
    if (!currentPiece || gameOver || paused) return;

    let dropPos = { ...position };
    while (!checkCollision(currentPiece, { x: dropPos.x, y: dropPos.y + 1 })) {
      dropPos = { x: dropPos.x, y: dropPos.y + 1 } satisfies Position;
    }

    lockPiece(currentPiece, dropPos);
  }, [checkCollision, currentPiece, gameOver, lockPiece, paused, position]);

  const pauseGame = useCallback(() => {
    if (gameOver) return;
    setPaused(true);
  }, [gameOver]);

  const resumeGame = useCallback(() => {
    if (gameOver) return;
    setPaused(false);
  }, [gameOver]);

  const togglePause = useCallback(() => {
    if (gameOver) return;
    setPaused((prev) => !prev);
  }, [gameOver]);

  const resetGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrentPiece(null);
    setNextPiece(null);
    setScore(0);
    setLevel(1);
    setLines(0);
    setGameOver(false);
    setPaused(false);
  }, []);

  const getGhostPosition = useCallback(() => {
    if (!currentPiece) return null;
    let ghostPos = { ...position };
    while (!checkCollision(currentPiece, { x: ghostPos.x, y: ghostPos.y + 1 })) {
      ghostPos = { x: ghostPos.x, y: ghostPos.y + 1 } satisfies Position;
    }
    return ghostPos;
  }, [checkCollision, currentPiece, position]);

  const presentation = useMemo(() => {
    const boardWithPiece = board.map((row) => [...row]);
    const ghostCells = new Set<string>();
    const ghostPos = getGhostPosition();

    if (currentPiece && ghostPos) {
      currentPiece.shape.forEach((row, y) => {
        row.forEach((cell, x) => {
          if (!cell) return;
          const boardY = ghostPos.y + y;
          const boardX = ghostPos.x + x;
          if (boardY < 0 || boardY >= BOARD_HEIGHT) return;
          if (boardX < 0 || boardX >= BOARD_WIDTH) return;
          if (boardWithPiece[boardY][boardX] === EMPTY_CELL) {
            ghostCells.add(`${boardY}-${boardX}`);
          }
        });
      });
    }

    if (currentPiece) {
      currentPiece.shape.forEach((row, y) => {
        row.forEach((cell, x) => {
          if (!cell) return;
          const boardY = position.y + y;
          const boardX = position.x + x;
          if (boardY < 0 || boardY >= BOARD_HEIGHT) return;
          if (boardX < 0 || boardX >= BOARD_WIDTH) return;
          boardWithPiece[boardY][boardX] = currentPiece.color;
        });
      });
    }

    return { boardWithPiece, ghostCells };
  }, [board, currentPiece, getGhostPosition, position]);

  const isNewRecord = score > bestRecord;

  useEffect(() => {
    if (!currentPiece && !gameOver) {
      spawnPiece();
    }
  }, [currentPiece, gameOver, spawnPiece]);

  useEffect(() => {
    if (gameOver || paused) return;
    const speed = Math.max(100, 1000 - (level - 1) * 100);
    const id = window.setInterval(() => {
      moveDown();
    }, speed);
    return () => window.clearInterval(id);
  }, [gameOver, level, moveDown, paused]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const value = window.localStorage.getItem(storageKey);
      if (!value) return;
      const parsed = parseInt(value, 10);
      if (!Number.isNaN(parsed)) {
        setHighScore(parsed);
        setBestRecord(parsed);
      }
    } catch (error) {
      console.warn('Failed to load Tetris high score from storage', error);
    }
  }, []);

  useEffect(() => {
    if (score <= highScore) return;
    setHighScore(score);
    setBestRecord(score);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey, String(score));
    } catch (error) {
      console.warn('Failed to persist Tetris high score to storage', error);
    }
  }, [highScore, score]);

  const moveLeft = useCallback(() => moveHorizontal(-1), [moveHorizontal]);
  const moveRight = useCallback(() => moveHorizontal(1), [moveHorizontal]);

  return {
    board: presentation.boardWithPiece,
    ghostCells: presentation.ghostCells,
    currentPiece,
    nextPiece,
    score,
    level,
    lines,
    highScore,
    isNewRecord,
    paused,
    gameOver,
    actions: {
      moveLeft,
      moveRight,
      softDrop: moveDown,
      rotate,
      hardDrop,
      pauseGame,
      resumeGame,
      togglePause,
      resetGame
    }
  } as const;
};







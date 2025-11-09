import type { ReactNode } from 'react';
import { EMPTY_CELL } from '../../constants';
import { Cell } from '../../types';

interface GameBoardProps {
  board: Cell[][];
  ghostCells: Set<string>;
  overlay?: ReactNode;
}

const GameBoard = ({ board, ghostCells, overlay }: GameBoardProps) => {
  const columns = board[0]?.length ?? 0;

  return (
    <div className="relative">
      <div
        className="grid gap-[3px] bg-gray-900/70 p-2 rounded-xl border border-white/10 shadow-inner"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {board.map((row, y) =>
          row.map((cell, x) => {
            const key = `${y}-${x}`;
            const isGhost = ghostCells.has(key);
            const baseClasses =
              cell === EMPTY_CELL
                ? isGhost
                  ? 'border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_10px_rgba(34,211,238,0.35)]'
                  : 'bg-gray-900/60 border border-gray-800/70'
                : `${cell} border border-white/20 shadow-[0_6px_12px_rgba(8,47,73,0.5)]`;

            return <div key={key} className={`w-8 h-8 rounded-md transition-all duration-200 ${baseClasses}`} />;
          })
        )}
      </div>

      {overlay}
    </div>
  );
};

export default GameBoard;


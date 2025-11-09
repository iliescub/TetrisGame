import { Pause, Play, RefreshCcw, RotateCw, Trophy } from 'lucide-react';

import { Tetromino } from '../../types';

interface SidePanelProps {
  score: number;
  level: number;
  lines: number;
  highScore: number;
  isNewRecord: boolean;
  nextPiece: Tetromino | null;
  paused: boolean;
  gameOver: boolean;
  onTogglePause: () => void;
  onRotate: () => void;
  onReset: () => void;
}

const SidePanel = ({
  score,
  level,
  lines,
  highScore,
  isNewRecord,
  nextPiece,
  paused,
  gameOver,
  onTogglePause,
  onRotate,
  onReset
}: SidePanelProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-black/45 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/10 min-w-[220px]">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200">
                <Trophy size={20} />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">High Score</p>
                <p className="text-3xl font-bold text-white">{highScore.toLocaleString()}</p>
              </div>
            </div>
            {isNewRecord && (
              <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">New!</span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <StatBlock label="Score" value={score.toLocaleString()} highlight="text-white" />
            <StatBlock label="Level" value={level.toString()} highlight="text-cyan-400" />
            <StatBlock label="Lines" value={lines.toString()} highlight="text-purple-400" />
          </div>
        </div>
      </div>

      <div className="relative bg-black/45 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/10 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-pink-500/10" />
        <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Next</p>
        <div className="bg-gray-900/60 border border-white/10 p-4 rounded-lg flex items-center justify-center" style={{ minHeight: '120px' }}>
          {nextPiece ? (
            <div
              className="grid gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${nextPiece.shape[0].length}, 1fr)` }}
            >
              {nextPiece.shape.map((row: number[], y: number) =>
                row.map((cell: number, x: number) => (
                  <div
                    key={`${y}-${x}`}
                    className={`w-7 h-7 rounded-md ${
                      cell
                        ? `${nextPiece.color} border border-white/20 shadow-[0_4px_10px_rgba(8,47,73,0.5)]`
                        : 'bg-transparent'
                    }`}
                  />
                ))
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500">Loading...</p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={onTogglePause}
          disabled={gameOver}
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-lg font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {paused ? <Play size={20} /> : <Pause size={20} />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
        <button
          onClick={onRotate}
          disabled={gameOver}
          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-3 rounded-lg font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RotateCw size={20} />
          <span>Rotate</span>
        </button>
        <button
          onClick={onReset}
          className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 rounded-lg font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2"
        >
          <RefreshCcw size={20} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

interface StatBlockProps {
  label: string;
  value: string;
  highlight: string;
}

const StatBlock = ({ label, value, highlight }: StatBlockProps) => {
  return (
    <div>
      <p className="text-gray-400 text-xs uppercase tracking-wider">{label}</p>
      <p className={`text-2xl font-bold ${highlight}`}>{value}</p>
    </div>
  );
};

export default SidePanel;




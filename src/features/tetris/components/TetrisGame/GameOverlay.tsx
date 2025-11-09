interface GameOverlayProps {
  state: 'paused' | 'gameOver' | null;
  score: number;
  highScore: number;
  isNewRecord: boolean;
  onReset: () => void;
  onResume: () => void;
}

const GameOverlay = ({ state, score, highScore, isNewRecord, onReset, onResume }: GameOverlayProps) => {
  if (!state) return null;

  const isGameOver = state === 'gameOver';

  return (
    <div className="absolute inset-0 bg-black/85 backdrop-blur-sm rounded-xl border border-white/10 flex flex-col items-center justify-center gap-4 text-center px-6 py-4">
      <h2 className="text-4xl font-bold text-white">{isGameOver ? 'GAME OVER' : 'PAUSED'}</h2>
      {isGameOver ? (
        <div className="space-y-1 text-gray-300">
          <p className="text-lg font-semibold text-white">Score {score.toLocaleString()}</p>
          <p className="text-sm text-gray-400">High Score {highScore.toLocaleString()}</p>
          {isNewRecord && <p className="text-sm font-semibold text-cyan-300">New personal best!</p>}
        </div>
      ) : (
        <p className="text-sm text-gray-300">Press P or tap Resume to keep stacking.</p>
      )}

      <div className="flex gap-3">
        {isGameOver ? (
          <button
            onClick={onReset}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Play Again
          </button>
        ) : (
          <button
            onClick={onResume}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Resume
          </button>
        )}
      </div>
    </div>
  );
};

export default GameOverlay;

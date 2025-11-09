import { Square } from 'lucide-react';

import { useKeyboardControls } from '../../hooks/useKeyboardControls';
import { useTetrisEngine } from '../../hooks/useTetrisEngine';
import ControlsLegend from './ControlsLegend';
import GameBoard from './GameBoard';
import GameOverlay from './GameOverlay';
import SidePanel from './SidePanel';

const TetrisGame =  () => {
  const {
    board,
    ghostCells,
    nextPiece,
    score,
    level,
    lines,
    highScore,
    isNewRecord,
    paused,
    gameOver,
    actions
  } = useTetrisEngine();

  useKeyboardControls(
    {
      moveLeft: actions.moveLeft,
      moveRight: actions.moveRight,
      softDrop: actions.softDrop,
      rotate: actions.rotate,
      hardDrop: actions.hardDrop,
      togglePause: actions.togglePause
    },
    { disabled: gameOver }
  );

  const overlayState = gameOver ? 'gameOver' : paused ? 'paused' : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 relative overflow-hidden flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-24 w-96 h-96 bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-48 -right-24 w-[28rem] h-[28rem] bg-pink-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-6 items-start w-full max-w-6xl">
        <section className="relative bg-black/45 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/10 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-pink-500/10" />
          <header className="flex items-center justify-between mb-4 relative z-10">
            <div>
              <h1 className="text-4xl font-bold text-white flex items-center gap-2">
                <Square className="text-cyan-400" />
                TETRIS
              </h1>
              <p className="text-sm text-gray-300 mt-1">Stack smarter, chase the record.</p>
            </div>
          </header>

          <div className="relative z-10">
            <GameBoard
              board={board}
              ghostCells={ghostCells}
              overlay={
                <GameOverlay
                  state={overlayState}
                  score={score}
                  highScore={highScore}
                  isNewRecord={isNewRecord}
                  onReset={actions.resetGame}
                  onResume={actions.resumeGame}
                />
              }
            />

            <ControlsLegend />
          </div>
        </section>

        <SidePanel
          score={score}
          level={level}
          lines={lines}
          highScore={highScore}
          isNewRecord={isNewRecord}
          nextPiece={nextPiece}
          paused={paused}
          gameOver={gameOver}
          onTogglePause={actions.togglePause}
          onRotate={actions.rotate}
          onReset={actions.resetGame}
        />
      </div>
    </div>
  );
};

export default TetrisGame;

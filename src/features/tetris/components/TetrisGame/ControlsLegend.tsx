import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Keyboard } from 'lucide-react';

const ControlsLegend =  () => {
  return (
    <div className="mt-4 bg-black/35 border border-white/10 rounded-xl p-4 text-gray-200 text-sm space-y-3">
      <p className="text-xs uppercase tracking-wider text-gray-400">Controls</p>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-cyan-300">
          <ArrowLeft size={16} />
          <ArrowRight size={16} />
        </span>
        <span>Move</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-indigo-300">
          <ArrowUp size={16} />
        </span>
        <span>Rotate</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-emerald-300">
          <ArrowDown size={16} />
        </span>
        <span>Soft Drop</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-fuchsia-300">
          <Keyboard size={16} />
          Space
        </span>
        <span>Hard Drop</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-yellow-300 font-semibold">P</span>
        <span>Pause</span>
      </div>
    </div>
  );
};

export default ControlsLegend;

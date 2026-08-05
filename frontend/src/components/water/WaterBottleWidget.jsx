import React from 'react';
import { Droplet, Plus, RefreshCw, Target } from 'lucide-react';

const WaterBottleWidget = ({ intake = 0, goal = 2500, onQuickAdd, onUpdateGoal }) => {
  const percentage = Math.min(Math.round((intake / goal) * 100), 100);

  return (
    <div className="glass-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-200/80 dark:border-slate-800/80">
      {/* Animated Liquid Visual Indicator */}
      <div className="relative w-40 h-56 flex flex-col items-center justify-end rounded-3xl bg-slate-100 dark:bg-slate-800/60 border-4 border-cyan-500/30 overflow-hidden shadow-inner p-2 flex-shrink-0">
        {/* Liquid Fill */}
        <div
          className="w-full bg-gradient-to-t from-cyan-600 via-cyan-500 to-blue-400 rounded-2xl transition-all duration-1000 ease-out relative flex items-center justify-center shadow-lg"
          style={{ height: `${Math.max(percentage, 8)}%` }}
        >
          <div className="absolute inset-0 bg-white/10 animate-pulse pointer-events-none"></div>
        </div>

        {/* Floating Percentage Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
          <Droplet className="w-8 h-8 text-cyan-500 drop-shadow-md mb-1 animate-bounce" />
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white drop-shadow">
            {percentage}%
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
            Goal Met
          </span>
        </div>
      </div>

      {/* Stats & Preset Buttons */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-center md:justify-start gap-1 mb-1">
            <Target className="w-3.5 h-3.5 text-cyan-500" /> Daily Target Status
          </span>
          <div className="flex items-baseline justify-center md:justify-start gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
              {intake.toLocaleString()}
            </span>
            <span className="text-slate-400 font-semibold text-lg">
              / {goal.toLocaleString()} mL
            </span>
          </div>
        </div>

        {/* Container Preset Action Buttons */}
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
            Quick Log Container Presets
          </span>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => onQuickAdd(250, 'Glass (250mL)')}
              className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 border border-cyan-200 dark:border-cyan-800/50 flex flex-col items-center gap-1 transition-all group"
            >
              <span className="text-xl">🥛</span>
              <span className="text-xs font-bold text-cyan-700 dark:text-cyan-300">+250 mL</span>
              <span className="text-[10px] text-slate-400">Glass</span>
            </button>

            <button
              onClick={() => onQuickAdd(500, 'Bottle (500mL)')}
              className="p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-white shadow-md shadow-cyan-500/25 flex flex-col items-center gap-1 transition-all group"
            >
              <span className="text-xl">🧴</span>
              <span className="text-xs font-bold">+500 mL</span>
              <span className="text-[10px] opacity-80">Bottle</span>
            </button>

            <button
              onClick={() => onQuickAdd(750, 'Flask (750mL)')}
              className="p-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/25 flex flex-col items-center gap-1 transition-all group"
            >
              <span className="text-xl">🥤</span>
              <span className="text-xs font-bold">+750 mL</span>
              <span className="text-[10px] opacity-80">Flask</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterBottleWidget;

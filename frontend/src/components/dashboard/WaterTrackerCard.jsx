import React, { useState } from 'react';
import { Droplet, Plus, CheckCircle, RefreshCw } from 'lucide-react';

const WaterTrackerCard = ({ intake = 0, goal = 2500, onLogWater }) => {
  const [isLogging, setIsLogging] = useState(false);

  const percentage = Math.min(Math.round((intake / goal) * 100), 100);

  const handleQuickAdd = async (amount) => {
    setIsLogging(true);
    await onLogWater(amount);
    setIsLogging(false);
  };

  return (
    <div className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-cyan-500">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Droplet className="w-4 h-4 text-cyan-500" /> Hydration Tracker
          </span>
          <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-1 rounded-full">
            {percentage}% Goal Met
          </span>
        </div>

        {/* Big Intake Counter */}
        <div className="flex items-baseline gap-2 my-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {intake.toLocaleString()}
          </span>
          <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            / {goal.toLocaleString()} mL
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden my-4 relative">
          <div
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="flex items-center gap-2 pt-2">
        <button
          onClick={() => handleQuickAdd(250)}
          disabled={isLogging}
          className="flex-1 py-2 px-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300 font-semibold text-xs border border-cyan-200 dark:border-cyan-800/50 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" /> +250 mL
        </button>

        <button
          onClick={() => handleQuickAdd(500)}
          disabled={isLogging}
          className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-xs shadow-md shadow-cyan-500/20 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" /> +500 mL
        </button>
      </div>
    </div>
  );
};

export default WaterTrackerCard;

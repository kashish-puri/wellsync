import React from 'react';
import { Moon, Star, Bed } from 'lucide-react';

const SleepSummaryCard = ({ sleepHours = 7.5, sleepQuality = 'Good', onUpdateSleep }) => {
  const getQualityBadge = (quality) => {
    switch (quality) {
      case 'Excellent':
        return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      case 'Good':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Fair':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default:
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    }
  };

  return (
    <div className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-indigo-500">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Moon className="w-4 h-4 text-indigo-500" /> Sleep Analytics
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getQualityBadge(sleepQuality)}`}>
            {sleepQuality} Rest
          </span>
        </div>

        <div className="flex items-baseline gap-2 my-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {sleepHours}
          </span>
          <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            / 8.0 hrs target
          </span>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden my-3">
          <div
            className="bg-indigo-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min((sleepHours / 8) * 100, 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">Restorative Sleep</span>
        <div className="flex gap-1">
          {[6, 7, 8, 9].map((hrs) => (
            <button
              key={hrs}
              onClick={() => onUpdateSleep(hrs)}
              className={`px-2 py-1 rounded-lg font-semibold text-[11px] transition-colors ${
                sleepHours === hrs
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
              }`}
            >
              {hrs}h
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SleepSummaryCard;

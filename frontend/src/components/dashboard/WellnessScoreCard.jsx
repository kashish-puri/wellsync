import React from 'react';
import { ShieldCheck, Award, Zap, Info } from 'lucide-react';

const WellnessScoreCard = ({ score = 0, breakdown = {} }) => {
  // Determine score status tier & color gradient
  const getScoreTier = (val) => {
    if (val >= 80) return { label: 'Optimal Wellness', color: 'from-emerald-500 to-teal-400', badge: 'bg-emerald-500/10 text-emerald-500' };
    if (val >= 60) return { label: 'Good Balance', color: 'from-teal-500 to-cyan-400', badge: 'bg-teal-500/10 text-teal-500' };
    if (val >= 40) return { label: 'Moderate', color: 'from-amber-500 to-yellow-400', badge: 'bg-amber-500/10 text-amber-500' };
    return { label: 'Needs Focus', color: 'from-rose-500 to-orange-400', badge: 'bg-rose-500/10 text-rose-500' };
  };

  const tier = getScoreTier(score);

  return (
    <div className="glass-card p-6 relative overflow-hidden flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-emerald-500" /> Daily Wellness Index
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tier.badge}`}>
            {tier.label}
          </span>
        </div>

        {/* Score Circle Display */}
        <div className="flex items-center gap-6 my-2">
          <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500 stroke-current transition-all duration-1000 ease-out"
                strokeDasharray={`${score}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {score}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">/ 100</span>
            </div>
          </div>

          {/* Quick Metrics Progress Indicators */}
          <div className="flex-1 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Hydration</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{breakdown.water || 0}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-cyan-500 h-full rounded-full transition-all duration-500" style={{ width: `${breakdown.water || 0}%` }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Sleep & Rest</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{breakdown.sleep || 0}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full transition-all duration-500" style={{ width: `${breakdown.sleep || 0}%` }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Workout & Mood</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{breakdown.activity || 0}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${breakdown.activity || 0}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500" /> Dynamic algorithmic calculation
        </span>
        <span className="text-emerald-500 font-medium">Updated live</span>
      </div>
    </div>
  );
};

export default WellnessScoreCard;

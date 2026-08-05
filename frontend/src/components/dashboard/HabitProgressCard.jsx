import React from 'react';
import { CheckSquare, Flame, CheckCircle2 } from 'lucide-react';

const HabitProgressCard = ({ completed = 0, total = 5, onToggleHabit }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-purple-500">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <CheckSquare className="w-4 h-4 text-purple-500" /> Daily Habits
          </span>
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full">
            {completed} / {total} Done
          </span>
        </div>

        <div className="flex items-baseline gap-2 my-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {percentage}%
          </span>
          <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            completion rate
          </span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden my-3">
          <div
            className="bg-purple-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <Flame className="w-3.5 h-3.5 text-orange-500" /> 5 Day Streak
        </span>
        <button
          onClick={onToggleHabit}
          className="text-purple-500 font-semibold hover:underline flex items-center gap-1"
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> Log Habit
        </button>
      </div>
    </div>
  );
};

export default HabitProgressCard;

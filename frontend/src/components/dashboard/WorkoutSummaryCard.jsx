import React from 'react';
import { Dumbbell, Flame, Timer, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WorkoutSummaryCard = ({ workoutMinutes = 0, caloriesBurned = 0 }) => {
  return (
    <div className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-emerald-500">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Dumbbell className="w-4 h-4 text-emerald-500" /> Physical Activity
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full">
            {workoutMinutes >= 30 ? 'Goal Achieved' : 'In Progress'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 my-2">
          {/* Minutes */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <Timer className="w-3.5 h-3.5 text-emerald-500" /> Active Time
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {workoutMinutes}
              </span>
              <span className="text-xs font-medium text-slate-400">mins</span>
            </div>
          </div>

          {/* Calories */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <Flame className="w-3.5 h-3.5 text-orange-500" /> Energy Burned
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {caloriesBurned}
              </span>
              <span className="text-xs font-medium text-slate-400">kcal</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">Target: 30+ mins daily</span>
        <button
          onClick={() => {}}
          className="text-emerald-500 font-semibold hover:underline flex items-center gap-0.5"
        >
          Workout Hub <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default WorkoutSummaryCard;

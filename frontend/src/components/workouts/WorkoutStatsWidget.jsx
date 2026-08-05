import React from 'react';
import { Dumbbell, Clock, Flame, Activity } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Gym',
  'Running',
  'Walking',
  'Cycling',
  'Swimming',
  'Yoga',
  'HIIT',
  'Sports'
];

const WorkoutStatsWidget = ({ stats = {}, selectedCategory, onSelectCategory }) => {
  const { totalWorkouts = 0, totalMinutes = 0, totalCalories = 0 } = stats;

  return (
    <div className="space-y-6">
      {/* 3 Summary Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Workouts</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Dumbbell className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{totalWorkouts}</span>
          <span className="text-xs text-slate-400 block mt-1">Sessions logged</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-teal-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Active Time</span>
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{totalMinutes}</span>
          <span className="text-xs text-slate-400 block mt-1">Minutes exercised</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-orange-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Calories</span>
            <div className="p-2 rounded-xl bg-orange-500/10 text-orange-500">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{totalCalories.toLocaleString()}</span>
          <span className="text-xs text-slate-400 block mt-1">kcal burned</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1">
          <Activity className="w-3.5 h-3.5" /> Filter:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutStatsWidget;

import React from 'react';
import { Check, Flame, Edit2, Trash2, Award } from 'lucide-react';

const HabitCard = ({ habit, onToggle, onEdit, onDelete }) => {
  const { _id, title, category, icon, currentStreak = 0, longestStreak = 0, isCompletedToday } = habit;

  return (
    <div className="glass-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300 flex items-center justify-between gap-4 group">
      <div className="flex items-center gap-4 min-w-0">
        {/* Checkbox Check-in Button */}
        <button
          onClick={() => onToggle(_id)}
          className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-sm transition-all duration-300 flex-shrink-0 ${
            isCompletedToday
              ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-emerald-500/30 scale-105 ring-4 ring-emerald-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:border-emerald-500 hover:text-emerald-500 border-2 border-slate-200 dark:border-slate-700'
          }`}
          title={isCompletedToday ? 'Completed today! Click to undo' : 'Click to complete for today'}
        >
          {isCompletedToday ? <Check className="w-6 h-6 stroke-[3]" /> : <span>{icon || '⚡'}</span>}
        </button>

        {/* Info */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`font-bold text-base truncate ${isCompletedToday ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
            <span className="font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-md text-[10px]">
              {category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-0.5 text-orange-500 font-bold text-[11px]">
              <Flame className="w-3.5 h-3.5 fill-orange-500" /> {currentStreak} Day Streak
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button
          onClick={() => onEdit(habit)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-purple-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Edit habit"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(_id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Delete habit"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default HabitCard;

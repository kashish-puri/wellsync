import React from 'react';
import { Target, Award, Plus, Edit2, Trash2, Calendar, CheckCircle2 } from 'lucide-react';

const GoalCard = ({ goal, onIncrement, onEdit, onDelete }) => {
  const {
    _id,
    title,
    category,
    targetValue,
    currentValue = 0,
    unit = 'units',
    deadline,
    status
  } = goal;

  const percentage = Math.min(Math.round((currentValue / targetValue) * 100), 100);
  const isAchieved = status === 'Achieved' || percentage >= 100;

  const formattedDeadline = deadline
    ? new Date(deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  return (
    <div className={`glass-card p-6 border transition-all duration-300 flex flex-col justify-between group ${
      isAchieved
        ? 'border-emerald-500/50 bg-emerald-500/5 shadow-emerald-500/10'
        : 'border-slate-200/80 dark:border-slate-800/80'
    }`}>
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {category}
            </span>
            {isAchieved ? (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500 text-white flex items-center gap-1 shadow-sm animate-pulse">
                🏆 Achieved
              </span>
            ) : (
              <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-full">
                {percentage}% Done
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(goal)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Edit goal"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(_id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Delete goal"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-extrabold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-emerald-500 transition-colors">
          {title}
        </h3>

        {/* Value Numbers */}
        <div className="flex items-baseline justify-between my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {currentValue.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              / {targetValue.toLocaleString()} {unit}
            </span>
          </div>

          {formattedDeadline && (
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-emerald-500" /> {formattedDeadline}
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden my-3">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              isAchieved
                ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                : 'bg-gradient-to-r from-teal-500 to-emerald-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Quick Progress Add Buttons */}
      {!isAchieved && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Log Progress</span>
          <button
            onClick={() => onIncrement(_id, 1)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1 transition-colors ml-auto"
          >
            <Plus className="w-3.5 h-3.5" /> +1
          </button>
          <button
            onClick={() => onIncrement(_id, 5)}
            className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" /> +5
          </button>
        </div>
      )}
    </div>
  );
};

export default GoalCard;

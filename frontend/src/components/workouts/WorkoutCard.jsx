import React from 'react';
import { Clock, Flame, Heart, Edit2, Trash2, TrendingUp, Calendar } from 'lucide-react';

const TYPE_ICONS = {
  Gym: '🏋️‍♂️',
  Running: '🏃‍♂️',
  Walking: '🚶‍♂️',
  Cycling: '🚴‍♂️',
  Swimming: '🏊‍♂️',
  Yoga: '🧘‍♀️',
  Pilates: '🤸‍♀️',
  Stretching: '🙆‍♂️',
  HIIT: '⚡',
  Sports: '⚽',
  'Home Workout': '🏠',
  'Custom Activity': '🎯'
};

const WorkoutCard = ({ workout, onEdit, onDelete }) => {
  const {
    _id,
    type,
    name,
    durationMinutes,
    caloriesBurned,
    intensity,
    moodBefore,
    moodAfter,
    notes,
    imageUrl,
    date
  } = workout;

  const icon = TYPE_ICONS[type] || '🏋️‍♂️';

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const moodDelta = (moodAfter || 8) - (moodBefore || 7);

  const getIntensityBadge = (lvl) => {
    switch (lvl) {
      case 'High':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default:
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  return (
    <div className="glass-card p-5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800/80 group">
      <div>
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-2xl shadow-sm">
              {icon}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-500 transition-colors">
                {name}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                <span className="font-medium text-slate-600 dark:text-slate-300">{type}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(workout)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Edit log"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(_id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Delete log"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional Image Banner */}
        {imageUrl && (
          <div className="mb-4 rounded-xl overflow-hidden h-36 w-full border border-slate-200/60 dark:border-slate-800/60">
            <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 my-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs">
          <div>
            <span className="text-slate-400 text-[10px] uppercase font-semibold flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-500" /> Time
            </span>
            <span className="font-extrabold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">
              {durationMinutes} <span className="text-[10px] font-normal">m</span>
            </span>
          </div>

          <div>
            <span className="text-slate-400 text-[10px] uppercase font-semibold flex items-center gap-1">
              <Flame className="w-3 h-3 text-orange-500" /> Burned
            </span>
            <span className="font-extrabold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">
              {caloriesBurned} <span className="text-[10px] font-normal">kcal</span>
            </span>
          </div>

          <div>
            <span className="text-slate-400 text-[10px] uppercase font-semibold flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-500" /> Mood
            </span>
            <span className="font-extrabold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block">
              {moodAfter}/10
              {moodDelta > 0 && (
                <span className="text-[10px] font-semibold text-emerald-500 ml-1">
                  +{moodDelta}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Notes */}
        {notes && (
          <p className="text-xs text-slate-500 dark:text-slate-400 italic line-clamp-2 mt-2 bg-white/40 dark:bg-slate-900/40 p-2.5 rounded-xl">
            "{notes}"
          </p>
        )}
      </div>

      {/* Footer Intensity Badge */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-400">Intensity Level</span>
        <span className={`px-2.5 py-0.5 rounded-full font-bold border text-[11px] ${getIntensityBadge(intensity)}`}>
          {intensity}
        </span>
      </div>
    </div>
  );
};

export default WorkoutCard;

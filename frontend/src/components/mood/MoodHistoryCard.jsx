import React from 'react';
import { Heart, Zap, ShieldAlert, Trash2, Calendar, Lock } from 'lucide-react';

const MoodHistoryCard = ({ log, onDelete }) => {
  const { _id, moodScore, energyLevel, stressLevel, anxietyLevel, triggers = [], notes, date } = log;

  const getMoodEmoji = (val) => {
    if (val >= 9) return { emoji: '😃', label: 'Vibrant' };
    if (val >= 7) return { emoji: '😌', label: 'Calm' };
    if (val >= 5) return { emoji: '😐', label: 'Neutral' };
    if (val >= 3) return { emoji: '😔', label: 'Low Energy' };
    return { emoji: '😫', label: 'Stressed' };
  };

  const meta = getMoodEmoji(moodScore);

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="glass-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="text-3xl p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
              {meta.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  {meta.label} ({moodScore}/10)
                </h3>
                <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60">
                  <Lock className="w-2.5 h-2.5" /> Private
                </span>
              </div>
              <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3 h-3" /> {formattedDate}
              </span>
            </div>
          </div>

          <button
            onClick={() => onDelete(_id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors opacity-80 group-hover:opacity-100"
            title="Delete log"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Dimension Metrics Grid */}
        <div className="grid grid-cols-4 gap-1.5 my-3 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-center text-xs">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Mood</span>
            <span className="font-extrabold text-teal-500">{moodScore}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Energy</span>
            <span className="font-extrabold text-amber-500">{energyLevel}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Stress</span>
            <span className="font-extrabold text-rose-500">{stressLevel}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Anxiety</span>
            <span className="font-extrabold text-indigo-500">{anxietyLevel}</span>
          </div>
        </div>

        {/* Triggers */}
        {triggers.length > 0 && (
          <div className="flex flex-wrap gap-1 my-2">
            {triggers.map((t, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-800/50 font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Notes */}
        {notes && (
          <p className="text-xs text-slate-500 dark:text-slate-400 italic line-clamp-2 mt-2 bg-white/40 dark:bg-slate-900/40 p-2.5 rounded-xl">
            "{notes}"
          </p>
        )}
      </div>
    </div>
  );
};

export default MoodHistoryCard;

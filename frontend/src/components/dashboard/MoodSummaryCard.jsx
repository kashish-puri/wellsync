import React from 'react';
import { Smile, Frown, Meh, Sparkles, Heart } from 'lucide-react';

const MoodSummaryCard = ({ moodScore = 7, onUpdateMood }) => {
  const getMoodMetadata = (score) => {
    if (score >= 9) return { emoji: '😃', label: 'Vibrant & Energized', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' };
    if (score >= 7) return { emoji: '😌', label: 'Calm & Positive', color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/60' };
    if (score >= 5) return { emoji: '😐', label: 'Balanced / Neutral', color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60' };
    if (score >= 3) return { emoji: '😔', label: 'Low Energy', color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/60' };
    return { emoji: '😫', label: 'High Stress / Anxious', color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/60' };
  };

  const meta = getMoodMetadata(moodScore);

  return (
    <div className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-teal-500">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-teal-500" /> Today's Mental State
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${meta.color}`}>
            {meta.label}
          </span>
        </div>

        <div className="flex items-center gap-4 my-2">
          <div className="text-4xl p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
            {meta.emoji}
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {moodScore}
              </span>
              <span className="text-slate-400 text-xs font-semibold">/ 10</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mental Clarity Rating</p>
          </div>
        </div>
      </div>

      {/* Mood Selector Buttons */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">Quick Log Mood</span>
        <div className="flex justify-between gap-1">
          {[3, 5, 7, 9].map((val) => (
            <button
              key={val}
              onClick={() => onUpdateMood(val)}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                moodScore === val
                  ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-950/40'
              }`}
            >
              {val === 3 ? '😔 3' : val === 5 ? '😐 5' : val === 7 ? '😌 7' : '😃 9'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodSummaryCard;

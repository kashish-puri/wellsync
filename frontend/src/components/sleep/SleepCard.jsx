import React from 'react';
import { Moon, Clock, Trash2, Calendar, Bed, Sparkles } from 'lucide-react';

const SleepCard = ({ log, onDelete }) => {
  const { _id, sleepTime, wakeTime, durationHours, quality, interruptions, notes, date } = log;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  const formatTimeString = (isoStr) => {
    if (!isoStr) return '--:--';
    const d = new Date(isoStr);
    return isNaN(d.getTime())
      ? '--:--'
      : d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getQualityBadge = (q) => {
    switch (q) {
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
    <div className="glass-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500">
              <Moon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 dark:text-white text-xl">
                  {durationHours} <span className="text-xs font-semibold text-slate-400">hrs</span>
                </span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getQualityBadge(quality)}`}>
                  {quality} Rest
                </span>
              </div>
              <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3 h-3 text-indigo-500" /> {formattedDate}
              </span>
            </div>
          </div>

          <button
            onClick={() => onDelete(_id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors opacity-80 group-hover:opacity-100"
            title="Delete sleep log"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Timestamps Row */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between text-xs my-3">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase block">Bedtime</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 block">
              {formatTimeString(sleepTime)}
            </span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase block">Woke Up</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 block">
              {formatTimeString(wakeTime)}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase block">Awakenings</span>
            <span className="font-bold text-indigo-500 mt-0.5 block">
              {interruptions}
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
    </div>
  );
};

export default SleepCard;

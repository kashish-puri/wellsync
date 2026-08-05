import React from 'react';
import { Calendar, Trash2, Heart, Tag } from 'lucide-react';

const CycleLogCard = ({ log, onDelete }) => {
  const { _id, startDate, endDate, flow, symptoms = [], notes } = log;

  const formattedStart = new Date(startDate).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  const formattedEnd = endDate
    ? new Date(endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null;

  return (
    <div className="glass-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-500">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white text-base block">
                {formattedStart} {formattedEnd ? `➔ ${formattedEnd}` : ''}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 inline-block mt-1">
                {flow} Flow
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

        {/* Symptoms Tags */}
        {symptoms.length > 0 && (
          <div className="flex flex-wrap gap-1.5 my-3">
            {symptoms.map((s, idx) => (
              <span
                key={idx}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                {s}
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

export default CycleLogCard;

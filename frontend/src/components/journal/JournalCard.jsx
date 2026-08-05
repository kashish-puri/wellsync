import React, { useState } from 'react';
import { BookOpen, Calendar, Edit2, Trash2, Lock, ChevronDown, ChevronUp } from 'lucide-react';

const MOOD_EMOJIS = {
  Ecstatic: '😃',
  Happy: '😊',
  Calm: '😌',
  Neutral: '😐',
  Sad: '😔',
  Anxious: '😰',
  Stressed: '😫'
};

const JournalCard = ({ journal, onEdit, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { _id, title, content, mood, tags = [], date } = journal;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const emoji = MOOD_EMOJIS[mood] || '😌';

  return (
    <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Top Meta Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80">
              {emoji}
            </span>
            <div>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                <Calendar className="w-3 h-3 text-indigo-500" /> {formattedDate}
              </span>
              <span className="text-[10px] text-indigo-500 font-semibold flex items-center gap-0.5 mt-0.5">
                <Lock className="w-2.5 h-2.5" /> Private Journal
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(journal)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Edit journal"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(_id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Delete journal"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-extrabold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-indigo-500 transition-colors">
          {title}
        </h3>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((t, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Content Body */}
        <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2 whitespace-pre-line">
          <p className={isExpanded ? '' : 'line-clamp-3'}>
            {content}
          </p>
        </div>
      </div>

      {/* Expand/Collapse Toggle */}
      {content.length > 150 && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-1"
          >
            {isExpanded ? (
              <>
                <span>Show Less</span> <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Read Full Entry</span> <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default JournalCard;

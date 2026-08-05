import React from 'react';
import { Search, Tag } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Gratitude',
  'Reflexion',
  'Ideas',
  'Goal Setting',
  'Mindfulness',
  'Personal Growth'
];

const JournalSearchFilter = ({ searchQuery, onSearchChange, selectedTag, onTagChange }) => {
  return (
    <div className="space-y-4">
      {/* Search Input Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search journal entries by title, keyword, or reflexion content..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-sm"
        />
      </div>

      {/* Category Tag Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1">
          <Tag className="w-3.5 h-3.5" /> Filter:
        </span>
        {CATEGORIES.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagChange(tag)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedTag === tag
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default JournalSearchFilter;

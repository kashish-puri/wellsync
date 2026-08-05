import React from 'react';
import { Sparkles, ShieldAlert, RefreshCw, Lightbulb } from 'lucide-react';

const AIInsightCard = ({ insight, onRefreshInsight }) => {
  const defaultInsight =
    "Great job maintaining your hydration goal today! Combining 2.5L of water with 7+ hours of sleep improves cognitive focus and physical energy by up to 20%. Keep up this momentum!";

  return (
    <div className="relative overflow-hidden glass-card p-6 border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-500/5 via-slate-900/0 to-emerald-500/5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              AI Wellness Insight
            </h3>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-wider">
              Personalized Motivation
            </span>
          </div>
        </div>

        <button
          onClick={onRefreshInsight}
          className="p-2 text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          title="Generate fresh insight"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="my-3 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2.5">
          <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <span>{insight || defaultInsight}</span>
        </p>
      </div>

      {/* Mandatory Non-Medical Disclaimer */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-[11px] text-slate-400">
        <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
        <span>WellSync AI insights are for general lifestyle encouragement and do not constitute medical advice or diagnosis.</span>
      </div>
    </div>
  );
};

export default AIInsightCard;

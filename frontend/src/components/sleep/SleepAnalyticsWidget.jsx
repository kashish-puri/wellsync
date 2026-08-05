import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine
} from 'recharts';
import { Moon, Clock, Award, TrendingUp } from 'lucide-react';

const SleepAnalyticsWidget = ({ analytics = {} }) => {
  const { avgDuration = '7.5', qualityCounts = {}, logs = [] } = analytics;

  const chartData = logs.map((item) => {
    const d = new Date(item.date);
    const day = isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US', { weekday: 'short' });
    return {
      day,
      duration: item.durationHours,
      target: 8.0
    };
  });

  return (
    <div className="space-y-6">
      {/* 3 Summary Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-indigo-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Sleep Duration</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Moon className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {avgDuration} <span className="text-xs text-slate-400 font-normal">hrs</span>
          </span>
          <span className="text-xs text-indigo-500 font-medium block mt-1">Target: 8.0 hrs</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Restful Nights</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {(qualityCounts.Excellent || 0) + (qualityCounts.Good || 0)}
          </span>
          <span className="text-xs text-emerald-500 font-medium block mt-1">Good or Excellent Quality</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Awakening Rate</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {qualityCounts.Fair || 0}
          </span>
          <span className="text-xs text-amber-500 font-medium block mt-1">Fair/Interrupted Nights</span>
        </div>
      </div>

      {/* Recharts BarChart comparing daily sleep vs 8h target */}
      {chartData.length > 0 && (
        <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" /> Sleep Consistency Trends
            </h3>
            <span className="text-xs font-medium text-slate-400">8.0 Hours Target Line</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 12]} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <ReferenceLine y={8.0} stroke="#6366f1" strokeDasharray="3 3" label={{ value: '8h Target', fill: '#6366f1', fontSize: 10 }} />
                <Bar dataKey="duration" name="Sleep Hours" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default SleepAnalyticsWidget;

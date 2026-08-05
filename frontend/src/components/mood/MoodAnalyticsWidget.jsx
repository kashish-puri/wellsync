import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { Heart, Zap, ShieldAlert, TrendingUp, Sparkles } from 'lucide-react';

const MoodAnalyticsWidget = ({ analytics = {} }) => {
  const { averages = {}, topTriggers = [], logs = [] } = analytics;

  const chartData = logs.map((item) => {
    const d = new Date(item.date);
    const day = isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
    return {
      date: day,
      mood: item.moodScore,
      energy: item.energyLevel,
      stress: item.stressLevel
    };
  });

  return (
    <div className="space-y-6">
      {/* 3 Summary Averages */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-teal-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Mood Score</span>
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-500">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {averages.avgMood || '7.0'} <span className="text-xs text-slate-400 font-normal">/ 10</span>
          </span>
          <span className="text-xs text-teal-500 font-medium block mt-1">Mental Clarity</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Energy Level</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {averages.avgEnergy || '7.0'} <span className="text-xs text-slate-400 font-normal">/ 10</span>
          </span>
          <span className="text-xs text-amber-500 font-medium block mt-1">Vitality Rating</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-rose-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Stress Level</span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {averages.avgStress || '3.0'} <span className="text-xs text-slate-400 font-normal">/ 10</span>
          </span>
          <span className="text-xs text-rose-500 font-medium block mt-1">Low Stress Goal</span>
        </div>
      </div>

      {/* Recharts Mood vs Stress Correlation Chart */}
      {chartData.length > 0 && (
        <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-500" /> Mood vs. Stress Trends
            </h3>
            <span className="text-xs font-medium text-slate-400">Last 14 Logs</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 10]} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="mood" name="Mood Rating" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorMood)" />
                <Area type="monotone" dataKey="stress" name="Stress Level" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorStress)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodAnalyticsWidget;

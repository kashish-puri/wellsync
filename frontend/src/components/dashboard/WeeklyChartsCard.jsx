import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Calendar, Droplets, HeartPulse } from 'lucide-react';

const WeeklyChartsCard = ({ data = [] }) => {
  const [activeTab, setActiveTab] = useState('wellness'); // 'wellness', 'hydration', 'mood'

  // Default sample fallback data for clean preview if no logs exist yet
  const sampleData = [
    { day: 'Mon', wellnessScore: 65, waterIntake: 1800, moodScore: 6, sleepHours: 6.5 },
    { day: 'Tue', wellnessScore: 72, waterIntake: 2200, moodScore: 7, sleepHours: 7.0 },
    { day: 'Wed', wellnessScore: 80, waterIntake: 2500, moodScore: 8, sleepHours: 7.5 },
    { day: 'Thu', wellnessScore: 75, waterIntake: 2100, moodScore: 7, sleepHours: 7.2 },
    { day: 'Fri', wellnessScore: 88, waterIntake: 2600, moodScore: 9, sleepHours: 8.0 },
    { day: 'Sat', wellnessScore: 85, waterIntake: 2400, moodScore: 8, sleepHours: 8.5 },
    { day: 'Sun', wellnessScore: 92, waterIntake: 2700, moodScore: 9, sleepHours: 8.0 }
  ];

  const chartData = data && data.length > 0 ? data : sampleData;

  return (
    <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" /> Weekly Trends & Analytics
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Visualize your wellness progression over the past 7 days
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl gap-1 text-xs">
          <button
            onClick={() => setActiveTab('wellness')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeTab === 'wellness'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Wellness Index
          </button>
          <button
            onClick={() => setActiveTab('hydration')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeTab === 'hydration'
                ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Hydration
          </button>
          <button
            onClick={() => setActiveTab('mood')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeTab === 'mood'
                ? 'bg-white dark:bg-slate-700 text-teal-600 dark:text-teal-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Mood & Sleep
          </button>
        </div>
      </div>

      {/* Chart Display */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'wellness' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWellness" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="wellnessScore" name="Wellness Score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorWellness)" />
            </AreaChart>
          ) : activeTab === 'hydration' ? (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="waterIntake" name="Water (mL)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[0, 10]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              />
              <Line type="monotone" dataKey="moodScore" name="Mood Score (1-10)" stroke="#14b8a6" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="sleepHours" name="Sleep Hours" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyChartsCard;

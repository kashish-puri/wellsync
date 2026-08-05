import React, { useState, useEffect } from 'react';
import { waterService } from '../services/api';
import WaterBottleWidget from '../components/water/WaterBottleWidget';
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
import { Droplet, Plus, Loader2, Trash2, Calendar, Target, Activity } from 'lucide-react';

const WaterTracker = () => {
  const [todayIntake, setTodayIntake] = useState(0);
  const [goal, setGoal] = useState(2500);
  const [logs, setLogs] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [newGoalInput, setNewGoalInput] = useState('2500');

  const fetchWaterData = async () => {
    try {
      const [logsRes, analyticsRes] = await Promise.all([
        waterService.getLogs(),
        waterService.getAnalytics()
      ]);

      if (logsRes.data.success) {
        setTodayIntake(logsRes.data.todayIntake);
        setGoal(logsRes.data.goal);
        setLogs(logsRes.data.logs);
        setNewGoalInput(String(logsRes.data.goal));
      }

      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load hydration data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWaterData();
  }, []);

  const handleQuickAddWater = async (amountMl, containerType) => {
    try {
      await waterService.addWater(amountMl, containerType);
      fetchWaterData();
    } catch (error) {
      console.error('Failed to log water intake:', error);
    }
  };

  const handleSaveGoal = async (e) => {
    e.preventDefault();
    try {
      await waterService.updateGoal(Number(newGoalInput));
      setIsEditingGoal(false);
      fetchWaterData();
    } catch (error) {
      console.error('Failed to update hydration goal:', error);
    }
  };

  const handleDeleteLog = async (id) => {
    if (window.confirm('Delete this water intake entry?')) {
      try {
        await waterService.deleteLog(id);
        fetchWaterData();
      } catch (error) {
        console.error('Failed to delete log:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-cyan-950/20 via-slate-900/10 to-blue-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Hydration Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Droplet className="w-8 h-8 text-cyan-500" /> Water Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Maintain optimal daily hydration, log water intake, and track fluid consistency.
          </p>
        </div>

        {/* Goal Edit Button / Form */}
        {isEditingGoal ? (
          <form onSubmit={handleSaveGoal} className="flex items-center gap-2">
            <input
              type="number"
              value={newGoalInput}
              onChange={(e) => setNewGoalInput(e.target.value)}
              className="px-3 py-2 rounded-xl border border-cyan-500 bg-slate-900 text-white text-xs w-28 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-semibold"
            >
              Save Target
            </button>
          </form>
        ) : (
          <button
            onClick={() => setIsEditingGoal(true)}
            className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Target className="w-3.5 h-3.5 text-cyan-500" /> Set Goal ({goal} mL)
          </button>
        )}
      </div>

      {/* Main Hydration Bottle Widget */}
      <WaterBottleWidget
        intake={todayIntake}
        goal={goal}
        onQuickAdd={handleQuickAddWater}
        onUpdateGoal={handleSaveGoal}
      />

      {/* Recharts Hydration Trends */}
      {analytics.length > 0 && (
        <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80">
          <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
            Weekly Hydration Trends (mL)
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <ReferenceLine y={goal} stroke="#06b6d4" strokeDasharray="3 3" label={{ value: 'Target Goal', fill: '#06b6d4', fontSize: 10 }} />
                <Bar dataKey="intake" name="Water (mL)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* History Log List */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
          Today's Intake History
        </h3>
        {loading ? (
          <div className="py-8 flex justify-center">
            <Loader2 className="w-6 h-6 text-cyan-500 animate-spin" />
          </div>
        ) : logs.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {logs.map((item) => (
              <div key={item._id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-xl">💧</span>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      +{item.amountMl} mL
                    </span>
                    <span className="text-slate-400 block text-[11px]">
                      {item.containerType || 'Glass'} • {new Date(item.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteLog(item._id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">No water intake logged yet today.</p>
        )}
      </div>
    </div>
  );
};

export default WaterTracker;

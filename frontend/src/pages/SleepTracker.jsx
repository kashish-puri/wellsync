import React, { useState, useEffect } from 'react';
import { sleepService } from '../services/api';
import SleepAnalyticsWidget from '../components/sleep/SleepAnalyticsWidget';
import SleepCard from '../components/sleep/SleepCard';
import SleepLogModal from '../components/sleep/SleepLogModal';
import { Moon, Plus, Loader2, Lock, ShieldCheck, Activity } from 'lucide-react';

const SleepTracker = () => {
  const [logs, setLogs] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchSleepData = async () => {
    try {
      const [logsRes, analyticsRes] = await Promise.all([
        sleepService.getLogs(),
        sleepService.getAnalytics()
      ]);

      if (logsRes.data.success) {
        setLogs(logsRes.data.data);
      }

      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load sleep history:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSleepData();
  }, []);

  const handleSaveSleep = async (formData) => {
    try {
      await sleepService.createLog(formData);
      fetchSleepData();
    } catch (error) {
      console.error('Failed to save sleep log:', error);
    }
  };

  const handleDeleteSleep = async (id) => {
    if (window.confirm('Are you sure you want to delete this sleep log entry?')) {
      try {
        await sleepService.deleteLog(id);
        fetchSleepData();
      } catch (error) {
        console.error('Failed to delete sleep log:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-indigo-950/20 via-slate-900/10 to-blue-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Sleep & Rest Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Moon className="w-8 h-8 text-indigo-500" /> Sleep Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor bedtime consistency, sleep duration, quality rating, and night awakenings.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Log Sleep Session
        </button>
      </div>

      {/* Privacy Guarantee */}
      <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-3 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>Sleep logs and night notes are strictly private to your personal WellSync account.</span>
      </div>

      {/* Analytics Widget */}
      <SleepAnalyticsWidget analytics={analytics} />

      {/* Sleep Logs Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading sleep analytics...</p>
        </div>
      ) : logs.length > 0 ? (
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Sleep History</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {logs.map((log) => (
              <SleepCard key={log._id} log={log} onDelete={handleDeleteSleep} />
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4 text-3xl">
            🌙
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Sleep Logs Recorded</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Log your bedtime and wake time to track your rest consistency and quality.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" /> Log Your First Sleep Session
          </button>
        </div>
      )}

      {/* Modal */}
      <SleepLogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSleep}
      />
    </div>
  );
};

export default SleepTracker;

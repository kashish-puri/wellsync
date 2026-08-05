import React, { useState, useEffect } from 'react';
import { moodService } from '../services/api';
import MoodAnalyticsWidget from '../components/mood/MoodAnalyticsWidget';
import MoodHistoryCard from '../components/mood/MoodHistoryCard';
import MoodLogModal from '../components/mood/MoodLogModal';
import { Heart, Plus, Loader2, Lock, ShieldCheck, Activity } from 'lucide-react';

const MoodTracker = () => {
  const [logs, setLogs] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchMoodData = async () => {
    try {
      const [logsRes, analyticsRes] = await Promise.all([
        moodService.getLogs(),
        moodService.getAnalytics()
      ]);

      if (logsRes.data.success) {
        setLogs(logsRes.data.data);
      }

      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load mood logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoodData();
  }, []);

  const handleSaveMood = async (formData) => {
    try {
      await moodService.createLog(formData);
      fetchMoodData();
    } catch (error) {
      console.error('Failed to save mood log:', error);
    }
  };

  const handleDeleteMood = async (id) => {
    if (window.confirm('Are you sure you want to delete this mood log entry?')) {
      try {
        await moodService.deleteLog(id);
        fetchMoodData();
      } catch (error) {
        console.error('Failed to delete mood log:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-teal-950/20 via-slate-900/10 to-emerald-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Mental Wellness Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-8 h-8 text-teal-500" /> Mood & Emotion Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track daily emotional state, energy levels, stress factors, and mindfulness reflexions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold text-sm shadow-lg shadow-teal-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Log Mood Today
        </button>
      </div>

      {/* Privacy Guarantee Alert */}
      <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center gap-3 text-teal-600 dark:text-teal-400 text-xs font-medium">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>Your mood logs, stress ratings, and journal notes are 100% private and never shared publicly.</span>
      </div>

      {/* Analytics Widget */}
      <MoodAnalyticsWidget analytics={analytics} />

      {/* Mood Logs Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-teal-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading mental wellness history...</p>
        </div>
      ) : logs.length > 0 ? (
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Mood History Logs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {logs.map((log) => (
              <MoodHistoryCard key={log._id} log={log} onDelete={handleDeleteMood} />
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-teal-500/10 text-teal-500 flex items-center justify-center mb-4 text-3xl">
            😌
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Mood Logs Recorded</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Record how you feel today to track stress patterns and boost mental clarity.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-teal-500/20"
          >
            <Plus className="w-4 h-4" /> Record Your First Mood Log
          </button>
        </div>
      )}

      {/* Modal */}
      <MoodLogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveMood}
      />
    </div>
  );
};

export default MoodTracker;

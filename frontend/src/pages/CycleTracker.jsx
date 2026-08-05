import React, { useState, useEffect } from 'react';
import { cycleService } from '../services/api';
import CyclePhaseCard from '../components/cycle/CyclePhaseCard';
import CycleLogCard from '../components/cycle/CycleLogCard';
import CycleLogModal from '../components/cycle/CycleLogModal';
import { Heart, Plus, Loader2, Lock, ShieldCheck, Activity } from 'lucide-react';

const CycleTracker = () => {
  const [predictions, setPredictions] = useState({});
  const [logs, setLogs] = useState([]);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCycleData = async () => {
    try {
      const res = await cycleService.getSummary();
      if (res.data.success) {
        setPredictions({ ...res.data.predictions });
        setLogs([...res.data.logs]);
        if (res.data.cycleLength) setCycleLength(Number(res.data.cycleLength));
        if (res.data.periodLength) setPeriodLength(Number(res.data.periodLength));
      }
    } catch (error) {
      console.error('Failed to load cycle data:', error);
    } finally {
      setLoading(false);
    }

  };

  useEffect(() => {
    fetchCycleData();
  }, []);

  const handleUpdateSettings = async (settingsData) => {
    try {
      const res = await cycleService.updateSettings(settingsData);
      if (res.data.success) {
        setCycleLength(Number(res.data.cycleLength));
        setPeriodLength(Number(res.data.periodLength));
        if (res.data.predictions) {
          setPredictions({ ...res.data.predictions });
        }
      }
    } catch (error) {
      console.error('Failed to update cycle settings:', error);
    }
  };




  const handleSaveCycleLog = async (formData) => {
    try {
      await cycleService.createLog(formData);
      fetchCycleData();
    } catch (error) {
      console.error('Failed to save cycle log:', error);
    }
  };

  const handleDeleteCycleLog = async (id) => {
    if (window.confirm('Delete this cycle log entry?')) {
      try {
        await cycleService.deleteLog(id);
        fetchCycleData();
      } catch (error) {
        console.error('Failed to delete cycle log:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-rose-950/20 via-slate-900/10 to-pink-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Menstrual & Symptom Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-500" /> Women's Health Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Private menstrual cycle tracking, symptom logging, phase calculation, and ovulation predictions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Log Period Entry
        </button>
      </div>

      {/* Strict Privacy Protection Guarantee */}
      <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-rose-600 dark:text-rose-400 text-xs font-medium">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>
          Strict Privacy Guarantee: Your menstrual and reproductive health data is end-to-end private to your account and never shared with third parties.
        </span>
      </div>

      {/* Cycle Phase & Predictions Card */}
      <CyclePhaseCard
        predictions={predictions}
        cycleLength={cycleLength}
        periodLength={periodLength}
        logs={logs}
        onUpdateSettings={handleUpdateSettings}
      />



      {/* History Log Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-rose-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading cycle data...</p>
        </div>
      ) : logs.length > 0 ? (
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Period Log History</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {logs.map((log) => (
              <CycleLogCard key={log._id} log={log} onDelete={handleDeleteCycleLog} />
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mb-4 text-3xl">
            🌸
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Cycle Entries Logged</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Log your latest period start date to calculate your current cycle phase and predict your next period.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-rose-500/20"
          >
            <Plus className="w-4 h-4" /> Log Period Start Date
          </button>
        </div>
      )}

      {/* Modal */}
      <CycleLogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCycleLog}
      />
    </div>
  );
};

export default CycleTracker;

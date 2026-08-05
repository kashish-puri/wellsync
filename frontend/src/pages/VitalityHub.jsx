import React, { useState, useEffect } from 'react';
import { vitalityService } from '../services/api';
import { Zap, Dumbbell, ShieldCheck, Plus, Trash2, Loader2, Award, Sparkles, TrendingUp } from 'lucide-react';

const VitalityHub = () => {
  const [summary, setSummary] = useState({ recoveryScore: 85, logs: [] });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [energyLevel, setEnergyLevel] = useState(8);
  const [muscleSoreness, setMuscleSoreness] = useState('Mild');
  const [strengthTrainingVolume, setStrengthTrainingVolume] = useState('');
  const [notes, setNotes] = useState('');

  const fetchVitalityData = async () => {
    try {
      const res = await vitalityService.getSummary();
      if (res.data.success) {
        setSummary(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch vitality data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVitalityData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await vitalityService.createLog({
        energyLevel: Number(energyLevel),
        muscleSoreness,
        strengthTrainingVolume: Number(strengthTrainingVolume) || 0,
        notes
      });
      setNotes('');
      setStrengthTrainingVolume('');
      fetchVitalityData();
    } catch (error) {
      console.error('Failed to log vitality entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this vitality log entry?')) {
      try {
        await vitalityService.deleteLog(id);
        fetchVitalityData();
      } catch (error) {
        console.error('Failed to delete log:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-500 font-heading">Loading Vitality & Athletic Recovery Hub...</p>
      </div>
    );
  }

  const recoveryScore = summary.recoveryScore || 80;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-cyan-950/20 via-slate-900/10 to-blue-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-500 uppercase tracking-wider mb-1">
            <Zap className="w-3.5 h-3.5" /> Male Athletic & Energy Optimization
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-heading flex items-center gap-2">
            Vitality & Recovery Hub 💪
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track muscle soreness, strength training volume, energy levels, and athletic recovery.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/80 dark:bg-slate-900/80 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 font-bold text-xl">
            {recoveryScore}%
          </div>
          <div>
            <span className="text-xs font-bold text-slate-900 dark:text-white block">Athletic Recovery Score</span>
            <span className="text-[10px] text-slate-400 font-semibold block">Based on muscle fatigue & energy</span>
          </div>
        </div>
      </div>

      {/* Grid Layout: Log Form vs Recovery Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Card */}
        <div className="lg:col-span-1 glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 space-y-5">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <Plus className="w-5 h-5 text-cyan-500" /> Log Daily Recovery & Strain
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Energy Rating */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Daily Energy Level (1 to 10)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={energyLevel}
                  onChange={(e) => setEnergyLevel(e.target.value)}
                  className="flex-1 accent-cyan-500"
                />
                <span className="font-extrabold text-sm px-3 py-1 rounded-xl bg-cyan-500/10 text-cyan-500">
                  {energyLevel}/10
                </span>
              </div>
            </div>

            {/* Muscle Soreness */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Muscle Soreness Level
              </label>
              <select
                value={muscleSoreness}
                onChange={(e) => setMuscleSoreness(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="None">None (Fully Recovered 🚀)</option>
                <option value="Mild">Mild (Normal Post-Workout ⚡)</option>
                <option value="Moderate">Moderate (Noticeable Fatigue 🏋️)</option>
                <option value="Severe">Severe (Needs Rest Day 🛑)</option>
              </select>
            </div>

            {/* Strength Training Volume */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Lifting Load / Volume Today (kg / reps)
              </label>
              <input
                type="number"
                value={strengthTrainingVolume}
                onChange={(e) => setStrengthTrainingVolume(e.target.value)}
                placeholder="e.g. 2500"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Workout Notes & Recovery Insights
              </label>
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Heavy leg press session, took 5g creatine, slept 8 hours..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save Vitality Entry'}
            </button>
          </form>
        </div>

        {/* Right Section: Logs History & Vitality Advice */}
        <div className="lg:col-span-2 space-y-6">
          {/* Athletic Optimization Card */}
          <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-500" />
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                Male Athletic & Vitality Recommendation
              </h3>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              To maximize testosterone production and athletic hypertrophy, pair strength training with 7–8 hours of deep sleep and adequate hydration (+2.5L daily). Include zinc, magnesium, and healthy fats in your nutrition plan for optimal muscle repair!
            </p>
          </div>

          {/* History List */}
          <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-cyan-500" /> Recent Athletic Logs
            </h3>

            {summary.logs && summary.logs.length > 0 ? (
              <div className="space-y-3">
                {summary.logs.map((log) => (
                  <div
                    key={log._id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-slate-900 dark:text-white text-xs">
                          Energy: {log.energyLevel}/10
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
                          Soreness: {log.muscleSoreness}
                        </span>
                        {log.strengthTrainingVolume > 0 && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500">
                            Volume: {log.strengthTrainingVolume} kg
                          </span>
                        )}
                      </div>
                      {log.notes && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic">
                          "{log.notes}"
                        </p>
                      )}
                      <span className="text-[10px] text-slate-400 block mt-1">
                        {new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDelete(log._id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Delete log"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic text-center py-6">No vitality entries logged yet. Fill out the form to log your first recovery score!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VitalityHub;

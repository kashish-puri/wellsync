import React, { useState, useEffect } from 'react';
import { Heart, Calendar, Sparkles, Clock, Settings, Check, ArrowRight, RefreshCw } from 'lucide-react';

const parseLocalDate = (dateStr) => {
  if (!dateStr) return null;
  const parts = dateStr.split('T')[0].split('-');
  if (parts.length === 3) {
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }
  return new Date(dateStr);
};

const CyclePhaseCard = ({ predictions = {}, cycleLength = 28, periodLength = 5, logs = [], onUpdateSettings }) => {
  const {
    currentPhase = 'Not Set',
    dayInCycle = 0,
    nextPeriodDate: serverNextPeriodDate,
    ovulationDate: serverOvulationDate,
    daysUntilPeriod: serverDaysUntilPeriod = 0
  } = predictions;

  const [showSettings, setShowSettings] = useState(false);
  const [newCycleLength, setNewCycleLength] = useState(cycleLength);
  const [newPeriodLength, setNewPeriodLength] = useState(periodLength);
  const [startDateInput, setStartDateInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Sync state whenever props update from backend
  useEffect(() => {
    setNewCycleLength(cycleLength);
    setNewPeriodLength(periodLength);
  }, [cycleLength, periodLength]);

  // Compute Live Responsive Predictions (Fallback to instant client calculation if prop updates)
  const computeLiveNextPeriod = () => {
    const latestLog = logs && logs.length > 0 ? logs[0] : null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const start = latestLog && latestLog.startDate ? new Date(latestLog.startDate) : new Date(today);
    start.setHours(0, 0, 0, 0);

    let nextDate = new Date(start);
    const activeCycleLen = Number(newCycleLength) || Number(cycleLength) || 28;
    nextDate.setDate(nextDate.getDate() + activeCycleLen);

    while (nextDate.getTime() <= today.getTime()) {
      nextDate.setDate(nextDate.getDate() + activeCycleLen);
    }

    const daysUntil = Math.max(
      0,
      Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    );

    const ovulation = new Date(nextDate);
    ovulation.setDate(ovulation.getDate() - 14);

    return {
      nextDate,
      daysUntil,
      ovulation
    };
  };

  const live = computeLiveNextPeriod();

  // Use live computed next date if server predictions are not present or updating
  const targetNextDate = serverNextPeriodDate ? parseLocalDate(serverNextPeriodDate) : live.nextDate;
  const targetOvulationDate = serverOvulationDate ? parseLocalDate(serverOvulationDate) : live.ovulation;
  const targetDaysUntil = serverDaysUntilPeriod !== undefined ? serverDaysUntilPeriod : live.daysUntil;

  const formattedNextPeriod = targetNextDate
    ? targetNextDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
    : 'Not predicted';

  const formattedOvulation = targetOvulationDate
    ? targetOvulationDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    : 'Not predicted';

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    if (onUpdateSettings) {
      await onUpdateSettings({
        cycleLength: Number(newCycleLength),
        periodLength: Number(newPeriodLength),
        startDate: startDateInput || undefined
      });
    }
    setIsSaving(false);
    setShowSettings(false);
  };

  return (
    <div className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-r from-rose-950/10 via-slate-900/10 to-pink-950/10 space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Phase Badge & Circular Indicator */}
        <div className="flex items-center gap-5">
          <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800/80 border-4 border-rose-500/40 flex flex-col items-center justify-center text-center shadow-lg flex-shrink-0">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
              Day {dayInCycle || 1}
            </span>
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider">
              of {newCycleLength || cycleLength} Days
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/10 text-rose-500 border border-rose-500/20">
                🌸 {currentPhase}
              </span>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-1.5 px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-colors text-xs font-bold flex items-center gap-1.5 border border-slate-200/60 dark:border-slate-700/60"
                title="Adjust Average Cycle Length & Start Date"
              >
                <Settings className="w-3.5 h-3.5" /> Adjust Cycle ({newCycleLength || cycleLength}d)
              </button>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {currentPhase === 'Menstrual Phase'
                ? 'Prioritize rest, hydration & gentle movement'
                : currentPhase === 'Follicular Phase'
                ? 'Energy rising! Great time for workouts & new goals'
                : currentPhase === 'Ovulatory Phase'
                ? 'Peak energy & social confidence'
                : 'Focus on self-care, sleep & mindfulness'}
            </h2>
          </div>
        </div>

        {/* Predictions Counters */}
        <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-md">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Next Expected Period</span>
            <span className="text-base sm:text-lg font-black text-rose-600 dark:text-rose-400 block font-heading">
              {formattedNextPeriod}
            </span>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mt-1">
              In ~{targetDaysUntil} days (Day {dayInCycle}/{newCycleLength || cycleLength})
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-md">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Estimated Ovulation</span>
            <span className="text-base sm:text-lg font-black text-purple-600 dark:text-purple-400 block font-heading">
              {formattedOvulation}
            </span>
            <span className="text-[11px] font-bold text-purple-500 block mt-1">
              Fertile Window
            </span>
          </div>
        </div>
      </div>

      {/* Cycle Length & Start Date Adjuster Drawer */}
      {showSettings && (
        <form onSubmit={handleSaveSettings} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-rose-500" /> Customize Cycle Parameters & Start Date
            </span>
            <span className="text-[10px] text-slate-400">
              Standard average: 28 days (Normal range: 21 to 45 days)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Last Period Start Date (Optional)
              </label>
              <input
                type="date"
                value={startDateInput}
                onChange={(e) => setStartDateInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Average Cycle Length (Days)
              </label>
              <input
                type="number"
                min="21"
                max="45"
                value={newCycleLength}
                onChange={(e) => setNewCycleLength(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Average Period Duration (Days)
              </label>
              <input
                type="number"
                min="2"
                max="10"
                value={newPeriodLength}
                onChange={(e) => setNewPeriodLength(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold shadow-md shadow-rose-500/20 flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSaving ? 'animate-spin' : ''}`} />
              <span>{isSaving ? 'Recalculating...' : 'Update & Recalculate Date'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CyclePhaseCard;

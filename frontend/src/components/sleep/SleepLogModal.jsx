import React, { useState } from 'react';
import { X, Moon, Clock, Bed, Sparkles, AlertCircle } from 'lucide-react';

const SleepLogModal = ({ isOpen, onClose, onSave }) => {
  const [sleepTime, setSleepTime] = useState('22:30');
  const [wakeTime, setWakeTime] = useState('06:30');
  const [quality, setQuality] = useState('Good');
  const [interruptions, setInterruptions] = useState(0);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Calculate estimated duration preview
  const calculateDurationPreview = () => {
    try {
      const [sH, sM] = sleepTime.split(':').map(Number);
      const [wH, wM] = wakeTime.split(':').map(Number);

      let sMins = sH * 60 + sM;
      let wMins = wH * 60 + wM;

      if (wMins < sMins) {
        wMins += 24 * 60;
      }

      const diffMins = wMins - sMins;
      const hrs = (diffMins / 60).toFixed(1);
      return hrs;
    } catch (e) {
      return '8.0';
    }
  };

  const durationPreview = calculateDurationPreview();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const todayStr = new Date().toISOString().split('T')[0];
    const sDate = new Date(`${todayStr}T${sleepTime}:00`);
    let wDate = new Date(`${todayStr}T${wakeTime}:00`);

    if (wDate <= sDate) {
      // Overnight sleep
      wDate.setDate(wDate.getDate() + 1);
    }

    await onSave({
      sleepTime: sDate.toISOString(),
      wakeTime: wDate.toISOString(),
      quality,
      interruptions: Number(interruptions),
      notes
    });

    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="glass-card w-full max-w-lg bg-white dark:bg-slate-900 shadow-2xl border border-slate-200/80 dark:border-slate-800 my-8 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Moon className="w-5 h-5 text-indigo-500" />
            <span>Log Sleep Session</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Bedtime & Wake time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1">
                <Moon className="w-3.5 h-3.5 text-indigo-500" /> Bedtime
              </label>
              <input
                type="time"
                required
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-500" /> Wake Time
              </label>
              <input
                type="time"
                required
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-semibold"
              />
            </div>
          </div>

          {/* Calculated Duration Preview Box */}
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/50 flex items-center justify-between text-indigo-700 dark:text-indigo-300">
            <span className="text-xs font-semibold uppercase tracking-wider">Calculated Rest</span>
            <span className="text-xl font-extrabold">{durationPreview} hours</span>
          </div>

          {/* Sleep Quality */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Sleep Quality Rating
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['Excellent', 'Good', 'Fair', 'Poor'].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuality(q)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    quality === q
                      ? q === 'Excellent'
                        ? 'bg-indigo-500 text-white'
                        : q === 'Good'
                        ? 'bg-emerald-500 text-white'
                        : q === 'Fair'
                        ? 'bg-amber-500 text-white'
                        : 'bg-rose-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Night Awakenings / Interruptions */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Night Awakenings / Interruptions
            </label>
            <input
              type="number"
              min="0"
              max="10"
              value={interruptions}
              onChange={(e) => setInterruptions(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Sleep Environment Notes (Optional)
            </label>
            <textarea
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Slept in cool room, read for 20 mins before sleeping."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Logging...' : 'Save Sleep Log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SleepLogModal;

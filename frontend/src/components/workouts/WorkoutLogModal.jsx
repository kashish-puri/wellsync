import React, { useState, useEffect } from 'react';
import { X, Dumbbell, Flame, Clock, Heart, Sparkles, Image as ImageIcon } from 'lucide-react';

const WORKOUT_TYPES = [
  { name: 'Gym', icon: '🏋️‍♂️' },
  { name: 'Running', icon: '🏃‍♂️' },
  { name: 'Walking', icon: '🚶‍♂️' },
  { name: 'Cycling', icon: '🚴‍♂️' },
  { name: 'Swimming', icon: '🏊‍♂️' },
  { name: 'Yoga', icon: '🧘‍♀️' },
  { name: 'Pilates', icon: '🤸‍♀️' },
  { name: 'Stretching', icon: '🙆‍♂️' },
  { name: 'HIIT', icon: '⚡' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Home Workout', icon: '🏠' },
  { name: 'Custom Activity', icon: '🎯' }
];

const WorkoutLogModal = ({ isOpen, onClose, onSave, initialData = null }) => {
  const [type, setType] = useState('Gym');
  const [name, setName] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [caloriesBurned, setCaloriesBurned] = useState(250);
  const [intensity, setIntensity] = useState('Medium');
  const [moodBefore, setMoodBefore] = useState(7);
  const [moodAfter, setMoodAfter] = useState(8);
  const [notes, setNotes] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setType(initialData.type || 'Gym');
      setName(initialData.name || '');
      setDurationMinutes(initialData.durationMinutes || 30);
      setCaloriesBurned(initialData.caloriesBurned || 250);
      setIntensity(initialData.intensity || 'Medium');
      setMoodBefore(initialData.moodBefore || 7);
      setMoodAfter(initialData.moodAfter || 8);
      setNotes(initialData.notes || '');
      setImageUrl(initialData.imageUrl || '');
    } else {
      setType('Gym');
      setName('');
      setDurationMinutes(30);
      setCaloriesBurned(250);
      setIntensity('Medium');
      setMoodBefore(7);
      setMoodAfter(8);
      setNotes('');
      setImageUrl('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSave({
      type,
      name: name.trim() || `${type} Session`,
      durationMinutes: Number(durationMinutes),
      caloriesBurned: Number(caloriesBurned),
      intensity,
      moodBefore: Number(moodBefore),
      moodAfter: Number(moodAfter),
      notes,
      imageUrl
    });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="glass-card w-full max-w-xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200/80 dark:border-slate-800 my-8 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-emerald-500" />
            <span>{initialData ? 'Edit Workout Entry' : 'Log New Workout'}</span>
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
          {/* Workout Type Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Select Workout Category
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {WORKOUT_TYPES.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setType(t.name)}
                  className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1 transition-all ${
                    type === t.name
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 font-bold shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <span className="text-lg">{t.icon}</span>
                  <span className="truncate w-full text-center">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Workout Title */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Workout Name / Title
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={`e.g. Morning ${type} Routine`}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          {/* Duration & Calories Burned */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-500" /> Duration (mins)
              </label>
              <input
                type="number"
                required
                min="1"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-500" /> Calories (kcal)
              </label>
              <input
                type="number"
                min="0"
                value={caloriesBurned}
                onChange={(e) => setCaloriesBurned(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          </div>

          {/* Intensity Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Intensity Level
            </label>
            <div className="flex gap-3">
              {['Low', 'Medium', 'High'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setIntensity(lvl)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    intensity === lvl
                      ? lvl === 'High'
                        ? 'bg-rose-500 text-white'
                        : lvl === 'Medium'
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Pre & Post Workout Mood Rating */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center justify-between">
                <span>Mood Before</span>
                <span className="text-emerald-500 font-bold">{moodBefore}/10</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={moodBefore}
                onChange={(e) => setMoodBefore(e.target.value)}
                className="w-full accent-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center justify-between">
                <span>Mood After</span>
                <span className="text-emerald-500 font-bold">{moodAfter}/10</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={moodAfter}
                onChange={(e) => setMoodAfter(e.target.value)}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              Workout Notes & Reflexions
            </label>
            <textarea
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Completed 4 sets of squat & bench press. Felt energetic!"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          {/* Optional Image URL */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-cyan-500" /> Photo URL (Optional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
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
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Saving Log...' : 'Save Workout Log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkoutLogModal;

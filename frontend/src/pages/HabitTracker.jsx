import React, { useState, useEffect } from 'react';
import { habitService } from '../services/api';
import HabitCard from '../components/habits/HabitCard';
import HabitModal from '../components/habits/HabitModal';
import { CheckSquare, Plus, Loader2, Flame, Award, Activity, Sparkles } from 'lucide-react';

const HabitTracker = () => {
  const [habits, setHabits] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const fetchHabitData = async () => {
    try {
      const [listRes, statsRes] = await Promise.all([
        habitService.getHabits(),
        habitService.getStats()
      ]);

      if (listRes.data.success) {
        setHabits(listRes.data.data);
      }

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load habits:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabitData();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingHabit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleSaveHabit = async (formData) => {
    try {
      if (editingHabit) {
        await habitService.updateHabit(editingHabit._id, formData);
      } else {
        await habitService.createHabit(formData);
      }
      fetchHabitData();
    } catch (error) {
      console.error('Failed to save habit:', error);
    }
  };

  const handleToggleHabit = async (id) => {
    try {
      await habitService.toggleHabit(id);
      fetchHabitData();
    } catch (error) {
      console.error('Failed to toggle habit:', error);
    }
  };

  const handleDeleteHabit = async (id) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      try {
        await habitService.deleteHabit(id);
        fetchHabitData();
      } catch (error) {
        console.error('Failed to delete habit:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-purple-950/20 via-slate-900/10 to-indigo-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Routine & Streak Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-8 h-8 text-purple-500" /> Habit Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Build consistent routines, complete daily check-ins, and build your streaks.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Create New Habit
        </button>
      </div>

      {/* Summary Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-purple-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Habits</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalHabits || 0}</span>
          <span className="text-xs text-slate-400 block mt-1">Active routines</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed Today</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {stats.completedToday || 0} <span className="text-xs font-normal text-slate-400">/ {stats.totalHabits || 0}</span>
          </span>
          <span className="text-xs text-emerald-500 font-medium block mt-1">
            {stats.completionRate || 0}% Completion Rate
          </span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-orange-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Best Streak</span>
            <div className="p-2 rounded-xl bg-orange-500/10 text-orange-500">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
            🔥 {stats.maxStreak || 0}
          </span>
          <span className="text-xs text-orange-500 font-medium block mt-1">Consecutive Days Record</span>
        </div>
      </div>

      {/* Habits List Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading your habit routines...</p>
        </div>
      ) : habits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {habits.map((h) => (
            <HabitCard
              key={h._id}
              habit={h}
              onToggle={handleToggleHabit}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteHabit}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4 text-3xl">
            ⚡
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Habits Created Yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Build your first healthy habit (e.g. Read 20 mins, Drink 3L water, Morning stretch).
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-purple-500/20"
          >
            <Plus className="w-4 h-4" /> Create Your First Habit
          </button>
        </div>
      )}

      {/* Modal */}
      <HabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveHabit}
        initialData={editingHabit}
      />
    </div>
  );
};

export default HabitTracker;

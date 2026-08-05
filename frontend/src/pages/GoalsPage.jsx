import React, { useState, useEffect } from 'react';
import { goalService } from '../services/api';
import GoalCard from '../components/goals/GoalCard';
import GoalModal from '../components/goals/GoalModal';
import { Target, Plus, Loader2, Award, Sparkles, Activity } from 'lucide-react';

const CATEGORIES = ['All', 'Fitness', 'Mental Wellness', 'Hydration', 'Sleep', 'Habits', 'Weight/Body', 'Custom'];

const GoalsPage = () => {
  const [goals, setGoals] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const fetchGoalData = async () => {
    try {
      const [listRes, statsRes] = await Promise.all([
        goalService.getGoals(selectedCategory),
        goalService.getStats()
      ]);

      if (listRes.data.success) {
        setGoals(listRes.data.data);
      }

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load goals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoalData();
  }, [selectedCategory]);

  const handleOpenCreateModal = () => {
    setEditingGoal(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleSaveGoal = async (formData) => {
    try {
      if (editingGoal) {
        await goalService.updateGoal(editingGoal._id, formData);
      } else {
        await goalService.createGoal(formData);
      }
      fetchGoalData();
    } catch (error) {
      console.error('Failed to save goal:', error);
    }
  };

  const handleIncrementProgress = async (id, delta) => {
    try {
      await goalService.updateProgress(id, { delta });
      fetchGoalData();
    } catch (error) {
      console.error('Failed to update goal progress:', error);
    }
  };

  const handleDeleteGoal = async (id) => {
    if (window.confirm('Are you sure you want to delete this wellness goal?')) {
      try {
        await goalService.deleteGoal(id);
        fetchGoalData();
      } catch (error) {
        console.error('Failed to delete goal:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-emerald-950/20 via-slate-900/10 to-teal-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Milestone & Target Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-8 h-8 text-emerald-500" /> Wellness Goals
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Set ambitious health milestones, track quantitative targets, and unlock achievements.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Set New Goal
        </button>
      </div>

      {/* Summary Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-emerald-500">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Total Goals</span>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalGoals || 0}</span>
          <span className="text-xs text-slate-400 block mt-1">Milestones set</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-teal-500">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">In Progress</span>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.inProgressCount || 0}</span>
          <span className="text-xs text-teal-500 font-medium block mt-1">Active targets</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-amber-500">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Achieved 🏆</span>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.achievedCount || 0}</span>
          <span className="text-xs text-amber-500 font-medium block mt-1">Completed milestones</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-cyan-500">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Avg Progress</span>
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.overallProgressPct || 0}%</span>
          <span className="text-xs text-cyan-500 font-medium block mt-1">Overall completion</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1">
          <Target className="w-3.5 h-3.5" /> Category:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Goals Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading your wellness goals...</p>
        </div>
      ) : goals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((g) => (
            <GoalCard
              key={g._id}
              goal={g}
              onIncrement={handleIncrementProgress}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteGoal}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 text-3xl">
            🎯
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Wellness Goals Set</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Set your first quantitative wellness target (e.g. 50 km running, 8 hrs sleep average).
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" /> Set Your First Goal
          </button>
        </div>
      )}

      {/* Modal */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveGoal}
        initialData={editingGoal}
      />
    </div>
  );
};

export default GoalsPage;

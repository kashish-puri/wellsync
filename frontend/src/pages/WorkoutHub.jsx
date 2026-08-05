import React, { useState, useEffect } from 'react';
import { workoutService } from '../services/api';
import WorkoutStatsWidget from '../components/workouts/WorkoutStatsWidget';
import WorkoutCard from '../components/workouts/WorkoutCard';
import WorkoutLogModal from '../components/workouts/WorkoutLogModal';
import { Dumbbell, Plus, Loader2, Sparkles, Activity } from 'lucide-react';

const WorkoutHub = () => {
  const [workouts, setWorkouts] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);

  const fetchWorkoutData = async () => {
    try {
      const [listRes, statsRes] = await Promise.all([
        workoutService.getWorkouts(selectedCategory),
        workoutService.getStats()
      ]);

      if (listRes.data.success) {
        setWorkouts(listRes.data.data);
      }

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load workouts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkoutData();
  }, [selectedCategory]);

  const handleOpenCreateModal = () => {
    setEditingWorkout(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (workout) => {
    setEditingWorkout(workout);
    setIsModalOpen(true);
  };

  const handleSaveWorkout = async (formData) => {
    try {
      if (editingWorkout) {
        await workoutService.updateWorkout(editingWorkout._id, formData);
      } else {
        await workoutService.createWorkout(formData);
      }
      fetchWorkoutData();
    } catch (error) {
      console.error('Failed to save workout:', error);
    }
  };

  const handleDeleteWorkout = async (id) => {
    if (window.confirm('Are you sure you want to delete this workout entry?')) {
      try {
        await workoutService.deleteWorkout(id);
        fetchWorkoutData();
      } catch (error) {
        console.error('Failed to delete workout:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-emerald-950/20 via-slate-900/10 to-teal-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Physical Activity Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-emerald-500" /> Workout Hub
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track, analyze, and optimize your fitness sessions across 12+ workout types.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Log Workout
        </button>
      </div>

      {/* Stats Summary & Category Filters */}
      <WorkoutStatsWidget
        stats={stats}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Workouts Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading workout logs...</p>
        </div>
      ) : workouts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((w) => (
            <WorkoutCard
              key={w._id}
              workout={w}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteWorkout}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 text-3xl">
            🏋️‍♂️
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Workouts Logged</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            {selectedCategory !== 'All'
              ? `No ${selectedCategory} workouts recorded yet.`
              : 'Start tracking your daily exercise, gym routines, running, or yoga.'}
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" /> Log Your First Workout
          </button>
        </div>
      )}

      {/* Workout Log / Edit Modal */}
      <WorkoutLogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveWorkout}
        initialData={editingWorkout}
      />
    </div>
  );
};

export default WorkoutHub;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/api';
import { Link } from 'react-router-dom';
import HolisticHealthMatrix from '../components/dashboard/HolisticHealthMatrix';
import WellnessScoreCard from '../components/dashboard/WellnessScoreCard';
import WaterTrackerCard from '../components/dashboard/WaterTrackerCard';
import MoodSummaryCard from '../components/dashboard/MoodSummaryCard';
import WorkoutSummaryCard from '../components/dashboard/WorkoutSummaryCard';
import SleepSummaryCard from '../components/dashboard/SleepSummaryCard';
import HabitProgressCard from '../components/dashboard/HabitProgressCard';
import WeeklyChartsCard from '../components/dashboard/WeeklyChartsCard';
import AIInsightCard from '../components/dashboard/AIInsightCard';

import {
  Activity,
  Loader2,
  Sparkles,
  Calendar,
  RefreshCw,
  Dumbbell,
  Bed,
  Droplet,
  CheckSquare,
  Bot,
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [todayLog, setTodayLog] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Dashboard Data on Mount
  const fetchDashboardData = async () => {
    try {
      const [todayRes, weeklyRes] = await Promise.all([
        dashboardService.getToday(),
        dashboardService.getWeeklyCharts()
      ]);

      if (todayRes.data.success) {
        setTodayLog(todayRes.data.data);
      }

      if (weeklyRes.data.success) {
        setWeeklyData(weeklyRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Quick Action Handlers
  const handleLogWater = async (amount) => {
    try {
      const res = await dashboardService.logWater(amount);
      if (res.data.success) {
        setTodayLog(res.data.data);
      }
    } catch (error) {
      console.error('Failed to log water:', error);
    }
  };

  const handleUpdateMood = async (score) => {
    try {
      const res = await dashboardService.quickLog({ moodScore: score });
      if (res.data.success) {
        setTodayLog(res.data.data);
      }
    } catch (error) {
      console.error('Failed to update mood:', error);
    }
  };

  const handleUpdateSleep = async (hours) => {
    try {
      const res = await dashboardService.quickLog({ sleepHours: hours });
      if (res.data.success) {
        setTodayLog(res.data.data);
      }
    } catch (error) {
      console.error('Failed to update sleep:', error);
    }
  };

  const handleToggleHabit = async () => {
    if (!todayLog) return;
    const nextVal = todayLog.habitsCompleted >= todayLog.habitsTotal ? 0 : todayLog.habitsCompleted + 1;
    try {
      const res = await dashboardService.quickLog({ habitsCompleted: nextVal });
      if (res.data.success) {
        setTodayLog(res.data.data);
      }
    } catch (error) {
      console.error('Failed to update habits:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-sm font-medium text-slate-500 font-heading">Loading your wellness dashboard...</p>
        </div>
      </div>
    );
  }

  // Calculate Time Greeting
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  // Calculate Breakdown Percentages
  const waterPct = todayLog ? Math.min(Math.round((todayLog.waterIntake / todayLog.waterGoal) * 100), 100) : 0;
  const sleepPct = todayLog ? Math.min(Math.round((todayLog.sleepHours / 8) * 100), 100) : 0;
  const activityPct = todayLog ? Math.min(Math.round((todayLog.workoutMinutes / 45) * 100), 100) : 0;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Google-Style Hero Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass-card p-6 sm:p-8 bg-gradient-to-r from-emerald-950/20 via-slate-900/10 to-teal-950/20 border border-slate-200/80 dark:border-slate-800/80 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" /> {formattedDate}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading">
            {greeting}, {user?.name || 'Companion'} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Here is your real-time daily wellness overview, score breakdown, and recommendations.
          </p>
        </div>

        <button
          onClick={() => {
            setRefreshing(true);
            fetchDashboardData();
          }}
          className="self-start md:self-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-2 transition-all duration-200 border border-slate-200/60 dark:border-slate-700/60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-emerald-500' : ''}`} />
          Refresh Metrics
        </button>
      </div>

      {/* Quick Access Shortcut Bar */}
      <div className="glass-card p-4 flex items-center gap-3 overflow-x-auto scrollbar-none border border-slate-200/80 dark:border-slate-800/80">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 px-2 flex-shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> Quick Actions:
        </span>
        <Link
          to="/workouts"
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all flex-shrink-0"
        >
          <Dumbbell className="w-3.5 h-3.5 text-emerald-500" /> Log Workout
        </Link>
        <Link
          to="/sleep"
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all flex-shrink-0"
        >
          <Bed className="w-3.5 h-3.5 text-indigo-500" /> Track Sleep
        </Link>
        <Link
          to="/water"
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all flex-shrink-0"
        >
          <Droplet className="w-3.5 h-3.5 text-cyan-500" /> Water Intake
        </Link>
        <Link
          to="/habits"
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all flex-shrink-0"
        >
          <CheckSquare className="w-3.5 h-3.5 text-purple-500" /> Habits
        </Link>
        <Link
          to="/ai-coach"
          className="px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5 transition-all flex-shrink-0 ml-auto"
        >
          <Bot className="w-3.5 h-3.5 text-emerald-500" /> Ask AI Coach <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* 5-Pillar Holistic Wellness Matrix & Dynamic Targeted Recommendation */}
      <HolisticHealthMatrix todayLog={todayLog || {}} />

      {/* Grid Row 1: Core Overview & Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Wellness Score */}
        <WellnessScoreCard
          score={todayLog?.wellnessScore || 0}
          breakdown={{ water: waterPct, sleep: sleepPct, activity: activityPct }}
        />

        {/* Card 2: Water Tracker */}
        <WaterTrackerCard
          intake={todayLog?.waterIntake || 0}
          goal={todayLog?.waterGoal || 2500}
          onLogWater={handleLogWater}
        />

        {/* Card 3: Mood Tracker */}
        <MoodSummaryCard
          moodScore={todayLog?.moodScore || 7}
          onUpdateMood={handleUpdateMood}
        />

        {/* Card 4: Workout Summary */}
        <WorkoutSummaryCard
          workoutMinutes={todayLog?.workoutMinutes || 0}
          caloriesBurned={todayLog?.caloriesBurned || 0}
        />

        {/* Card 5: Sleep Summary */}
        <SleepSummaryCard
          sleepHours={todayLog?.sleepHours || 0}
          sleepQuality={todayLog?.sleepQuality || 'Good'}
          onUpdateSleep={handleUpdateSleep}
        />

        {/* Card 6: Habit Progress */}
        <HabitProgressCard
          completed={todayLog?.habitsCompleted || 0}
          total={todayLog?.habitsTotal || 5}
          onToggleHabit={handleToggleHabit}
        />
      </div>

      {/* AI Motivation Insight Card */}
      <AIInsightCard
        insight={todayLog?.aiInsight}
        onRefreshInsight={fetchDashboardData}
      />

      {/* Grid Row 2: Weekly Trends Analytics */}
      <WeeklyChartsCard data={weeklyData} />
    </div>
  );
};

export default Dashboard;

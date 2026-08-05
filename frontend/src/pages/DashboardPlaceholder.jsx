import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Activity, User, ArrowRight, HeartPulse, CheckCircle2 } from 'lucide-react';

const DashboardPlaceholder = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white shadow-xl shadow-teal-900/20">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> WellSync Module 1 Active
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome, {user?.name}! 👋
          </h1>
          <p className="mt-3 text-emerald-100 text-sm sm:text-base leading-relaxed">
            Your secure account infrastructure and JWT authentication system are fully active. WellSync is ready to companion your mental, physical, and habit wellness journey.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/profile"
              className="px-5 py-2.5 rounded-xl bg-white text-emerald-800 font-semibold text-sm hover:bg-emerald-50 transition-colors shadow-md flex items-center gap-2"
            >
              <User className="w-4 h-4" /> View & Edit Profile
            </Link>
          </div>
        </div>

        {/* Decorative Background Icon */}
        <Activity className="absolute -right-10 -bottom-10 w-80 h-80 text-white/10 pointer-events-none" />
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="glass-card p-6 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              Active
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg">JWT Security</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Stateless authentication with bcrypt password hashing and Bearer token interception.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass-card p-6 border-l-4 border-l-teal-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
              <User className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400">
              Verified
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg">User Profile</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Full name, email validation, bio, custom avatar support, and custom wellness goals.
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass-card p-6 border-l-4 border-l-cyan-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
              <HeartPulse className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400">
              Next Module
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg">Module 2 Preview</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Main Dashboard with Wellness Scores, Mood Summary, Workout Hub, Water intake, and AI insights.
          </p>
        </div>
      </div>

      {/* User Details Summary */}
      <div className="glass-card p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Active Account Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/60">
            <span className="text-xs text-slate-400 uppercase font-semibold">Full Name</span>
            <p className="font-medium text-slate-800 dark:text-slate-200 mt-0.5">{user?.name}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/60">
            <span className="text-xs text-slate-400 uppercase font-semibold">Registered Email</span>
            <p className="font-medium text-slate-800 dark:text-slate-200 mt-0.5">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPlaceholder;

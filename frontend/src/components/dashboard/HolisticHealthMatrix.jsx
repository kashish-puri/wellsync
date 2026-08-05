import React from 'react';
import { ShieldCheck, Sparkles, TrendingUp, Droplet, Bed, Dumbbell, Smile, CheckSquare, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HolisticHealthMatrix = ({ todayLog = {} }) => {
  const waterIntake = todayLog.waterIntake || 0;
  const waterGoal = todayLog.waterGoal || 2500;
  const sleepHours = todayLog.sleepHours || 0;
  const workoutMinutes = todayLog.workoutMinutes || 0;
  const moodScore = todayLog.moodScore || 7;
  const habitsCompleted = todayLog.habitsCompleted || 0;
  const habitsTotal = todayLog.habitsTotal || 5;

  // Calculate 5 Pillar Scores (0 - 100%)
  const hydrationScore = Math.min(Math.round((waterIntake / waterGoal) * 100), 100);
  const sleepScore = Math.min(Math.round((sleepHours / 8) * 100), 100);
  const physicalScore = Math.min(Math.round((workoutMinutes / 45) * 100), 100);
  const emotionalScore = Math.min(Math.round((moodScore / 10) * 100), 100);
  const habitScore = habitsTotal > 0 ? Math.min(Math.round((habitsCompleted / habitsTotal) * 100), 100) : 0;

  const pillars = [
    { name: 'Hydration', score: hydrationScore, icon: Droplet, color: 'from-cyan-500 to-blue-500', text: 'text-cyan-500', bg: 'bg-cyan-500/10', path: '/water', unit: `${waterIntake}/${waterGoal} mL` },
    { name: 'Rest & Recovery', score: sleepScore, icon: Bed, color: 'from-indigo-500 to-purple-500', text: 'text-indigo-500', bg: 'bg-indigo-500/10', path: '/sleep', unit: `${sleepHours} hrs` },
    { name: 'Physical Activity', score: physicalScore, icon: Dumbbell, color: 'from-emerald-500 to-teal-500', text: 'text-emerald-500', bg: 'bg-emerald-500/10', path: '/workouts', unit: `${workoutMinutes} mins` },
    { name: 'Emotional Balance', score: emotionalScore, icon: Smile, color: 'from-teal-500 to-emerald-400', text: 'text-teal-500', bg: 'bg-teal-500/10', path: '/mood', unit: `${moodScore}/10 Rating` },
    { name: 'Habit Consistency', score: habitScore, icon: CheckSquare, color: 'from-purple-500 to-indigo-500', text: 'text-purple-500', bg: 'bg-purple-500/10', path: '/habits', unit: `${habitsCompleted}/${habitsTotal} Habits` },
  ];

  // Find lowest scoring pillar to give targeted focus advice
  const sortedPillars = [...pillars].sort((a, b) => a.score - b.score);
  const lowestPillar = sortedPillars[0];

  const getLowestPillarAdvice = (pillar) => {
    switch (pillar.name) {
      case 'Hydration':
        return 'Your hydration level is lower than your daily target. Drinking 2 glasses of water right now will improve focus and physical performance.';
      case 'Rest & Recovery':
        return 'Your rest score is below target. Consider winding down 30 minutes earlier tonight with dim lights and no blue light screens.';
      case 'Physical Activity':
        return 'You haven’t reached your movement goal today. A quick 15-minute walk or gentle stretching will boost your energy score!';
      case 'Emotional Balance':
        return 'Your emotional score shows room for reflection. Try taking 5 minutes to write in your Daily Journal or log your mood triggers.';
      default:
        return 'Complete 1 more habit today to build your streak and elevate your overall daily wellness index!';
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> 5-Pillar Holistic Wellness Matrix
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-heading">
            Personalized Balance Breakdown
          </h2>
        </div>
        <span className="text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full border border-slate-200/60 dark:border-slate-700/60 self-start sm:self-center">
          Real-time Context Sync
        </span>
      </div>

      {/* 5 Pillars Progress Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {pillars.map((p, idx) => {
          const IconComp = p.icon;
          return (
            <Link
              key={idx}
              to={p.path}
              className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${p.bg} ${p.text}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {p.score}%
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                  {p.name}
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                  {p.unit}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-700/60 h-2 rounded-full overflow-hidden mt-3">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${p.color} transition-all duration-700`}
                  style={{ width: `${p.score}%` }}
                ></div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Actionable Focus Recommendation Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/20 via-slate-900/10 to-teal-950/20 border border-emerald-500/30 flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 flex-shrink-0 mt-0.5">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              Targeted Focus Area Recommendation
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">
              Lowest Pillar: {lowestPillar.name} ({lowestPillar.score}%)
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {getLowestPillarAdvice(lowestPillar)}
          </p>
        </div>

        <Link
          to={lowestPillar.path}
          className="hidden sm:flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex-shrink-0 self-center"
        >
          <span>Improve {lowestPillar.name}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default HolisticHealthMatrix;

import React from 'react';
import { Trophy, Users, Check, Flame } from 'lucide-react';

const CommunityChallengesWidget = ({ challenges = [], onJoin }) => {
  return (
    <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" /> Active Community Challenges
        </h3>
        <span className="text-xs text-amber-500 font-semibold bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
          Group Milestones
        </span>
      </div>

      <div className="space-y-3">
        {challenges.map((c) => (
          <div
            key={c._id}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  {c.title}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500">
                  {c.durationDays} Days
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                {c.description}
              </p>
              <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mt-1">
                <Users className="w-3.5 h-3.5 text-indigo-500" /> {c.participantsCount} Community Participants
              </span>
            </div>

            <button
              onClick={() => onJoin(c._id)}
              disabled={c.isJoinedByMe}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0 ${
                c.isJoinedByMe
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-md shadow-amber-500/20'
              }`}
            >
              {c.isJoinedByMe ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Joined
                </>
              ) : (
                'Join Challenge'
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityChallengesWidget;

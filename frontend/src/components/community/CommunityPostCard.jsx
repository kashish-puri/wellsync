import React, { useState } from 'react';
import { Heart, MessageSquare, Trash2, Send, Lock, User } from 'lucide-react';

const CommunityPostCard = ({ post, onLike, onAddComment, onDelete }) => {
  const {
    _id,
    authorName,
    isAnonymous,
    content,
    category,
    likesCount = 0,
    comments = [],
    isLikedByMe,
    isMyPost,
    createdAt
  } = post;

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setIsSubmittingComment(true);
    await onAddComment(_id, commentText.trim());
    setCommentText('');
    setIsSubmittingComment(false);
  };

  return (
    <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300 space-y-4">
      {/* Post Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold shadow-sm ${
            isAnonymous
              ? 'bg-slate-200 dark:bg-slate-800 text-slate-500'
              : 'bg-gradient-to-tr from-indigo-500 to-blue-600 text-white'
          }`}>
            {isAnonymous ? <Lock className="w-4 h-4" /> : authorName.charAt(0).toUpperCase()}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                {authorName}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                {category}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              {formattedDate}
            </span>
          </div>
        </div>

        {isMyPost && (
          <button
            onClick={() => onDelete(_id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Delete post"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Post Content */}
      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
        {content}
      </p>

      {/* Interaction Buttons (Like & Comments Count) */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onLike(_id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
              isLikedByMe
                ? 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLikedByMe ? 'fill-rose-500' : ''}`} />
            <span>{likesCount} Likes</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-indigo-500" />
            <span>{comments.length} Comments</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-fade-in">
          {/* Comments List */}
          {comments.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {comments.map((c, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs border border-slate-200/50 dark:border-slate-800/50">
                  <span className="font-bold text-slate-900 dark:text-white mr-2">{c.authorName}:</span>
                  <span className="text-slate-700 dark:text-slate-300">{c.text}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">No comments yet. Be the first to comment!</p>
          )}

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a supportive comment..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={isSubmittingComment || !commentText.trim()}
              className="px-3 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold disabled:opacity-50 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CommunityPostCard;

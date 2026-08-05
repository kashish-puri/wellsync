import React, { useState, useEffect } from 'react';
import { communityService } from '../services/api';
import CommunityPostCard from '../components/community/CommunityPostCard';
import CreatePostModal from '../components/community/CreatePostModal';
import CommunityChallengesWidget from '../components/community/CommunityChallengesWidget';
import { Users, Plus, Loader2, ShieldCheck, Activity } from 'lucide-react';

const CATEGORIES = ['All', 'General', 'Workout Victory', 'Habit Milestone', 'Mindfulness', 'Motivation'];

const CommunityHub = () => {
  const [posts, setPosts] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCommunityData = async () => {
    try {
      const [postsRes, challengesRes] = await Promise.all([
        communityService.getPosts(selectedCategory),
        communityService.getChallenges()
      ]);

      if (postsRes.data.success) {
        setPosts(postsRes.data.data);
      }

      if (challengesRes.data.success) {
        setChallenges(challengesRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load community data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunityData();
  }, [selectedCategory]);

  const handleCreatePost = async (formData) => {
    try {
      await communityService.createPost(formData);
      fetchCommunityData();
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const handleLikePost = async (id) => {
    try {
      await communityService.toggleLike(id);
      fetchCommunityData();
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleAddComment = async (id, text) => {
    try {
      await communityService.addComment(id, text);
      fetchCommunityData();
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Delete your community post?')) {
      try {
        await communityService.deletePost(id);
        fetchCommunityData();
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  const handleJoinChallenge = async (id) => {
    try {
      await communityService.joinChallenge(id);
      fetchCommunityData();
    } catch (error) {
      console.error('Failed to join challenge:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-indigo-950/20 via-slate-900/10 to-blue-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Social & Group Wellness Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-8 h-8 text-indigo-500" /> Community Hub
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Connect with wellness companions, celebrate workout victories, and join group challenges.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Share Community Post
        </button>
      </div>

      {/* Group Challenges Widget */}
      <CommunityChallengesWidget challenges={challenges} onJoin={handleJoinChallenge} />

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1">
          <Users className="w-3.5 h-3.5 text-indigo-500" /> Topic:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feed List */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading community feed...</p>
        </div>
      ) : posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <CommunityPostCard
              key={post._id}
              post={post}
              onLike={handleLikePost}
              onAddComment={handleAddComment}
              onDelete={handleDeletePost}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4 text-3xl">
            💬
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Posts in this Topic Yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Be the first to share a post or workout victory with the community!
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" /> Publish First Post
          </button>
        </div>
      )}

      {/* Modal */}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreatePost}
      />
    </div>
  );
};

export default CommunityHub;

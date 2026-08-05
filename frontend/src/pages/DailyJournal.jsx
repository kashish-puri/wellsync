import React, { useState, useEffect } from 'react';
import { journalService } from '../services/api';
import JournalSearchFilter from '../components/journal/JournalSearchFilter';
import JournalCard from '../components/journal/JournalCard';
import JournalEntryModal from '../components/journal/JournalEntryModal';
import { BookOpen, Plus, Loader2, Lock, ShieldCheck, Activity } from 'lucide-react';

const DailyJournal = () => {
  const [journals, setJournals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJournal, setEditingJournal] = useState(null);

  const fetchJournals = async () => {
    try {
      const res = await journalService.getJournals(searchQuery, selectedTag);
      if (res.data.success) {
        setJournals(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch journal entries:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJournals();
    }, 300); // Debounce search

    return () => clearTimeout(timer);
  }, [searchQuery, selectedTag]);

  const handleOpenCreateModal = () => {
    setEditingJournal(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (journal) => {
    setEditingJournal(journal);
    setIsModalOpen(true);
  };

  const handleSaveJournal = async (formData) => {
    try {
      if (editingJournal) {
        await journalService.updateJournal(editingJournal._id, formData);
      } else {
        await journalService.createJournal(formData);
      }
      fetchJournals();
    } catch (error) {
      console.error('Failed to save journal entry:', error);
    }
  };

  const handleDeleteJournal = async (id) => {
    if (window.confirm('Are you sure you want to delete this journal entry?')) {
      try {
        await journalService.deleteJournal(id);
        fetchJournals();
      } catch (error) {
        console.error('Failed to delete journal entry:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-indigo-950/20 via-slate-900/10 to-purple-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Mindful Reflexion Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-indigo-500" /> Daily Journal
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Write, reflect, and organize your thoughts, gratitude, and personal growth goals.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="self-start sm:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> New Journal Entry
        </button>
      </div>

      {/* Privacy Commitment */}
      <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-3 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>Your journal entries are encrypted & private. They are never shared publicly or visible in community feeds.</span>
      </div>

      {/* Search Bar & Category Filters */}
      <JournalSearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
      />

      {/* Journal Entries Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading your journal entries...</p>
        </div>
      ) : journals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals.map((j) => (
            <JournalCard
              key={j._id}
              journal={j}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteJournal}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4 text-3xl">
            📖
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Journal Entries Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            {searchQuery || selectedTag !== 'All'
              ? 'No journals match your search query or selected tag filter.'
              : 'Write your first journal entry today for gratitude and mental clarity.'}
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" /> Create First Entry
          </button>
        </div>
      )}

      {/* Modal */}
      <JournalEntryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveJournal}
        initialData={editingJournal}
      />
    </div>
  );
};

export default DailyJournal;

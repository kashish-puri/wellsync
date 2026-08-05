import React, { useState, useEffect } from 'react';
import { aiService } from '../services/api';
import AICoachChatWindow from '../components/ai/AICoachChatWindow';
import { Bot, Sparkles, RefreshCw, ShieldAlert, Activity } from 'lucide-react';

const AICoachPage = () => {
  const [dailyInsight, setDailyInsight] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [loadingInsight, setLoadingInsight] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);

  const fetchDailyInsight = async () => {
    setLoadingInsight(true);
    try {
      const res = await aiService.getDailyInsight();
      if (res.data.success) {
        setDailyInsight(res.data.insight);
      }
    } catch (error) {
      console.error('Failed to load AI Daily Insight:', error);
    } finally {
      setLoadingInsight(false);
    }
  };

  const fetchChatHistory = async () => {
    try {
      const res = await aiService.getChatHistory();
      if (res.data.success) {
        setChatMessages(res.data.data);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  useEffect(() => {
    fetchDailyInsight();
    fetchChatHistory();
  }, []);

  const handleSendMessage = async (text) => {
    setLoadingChat(true);
    try {
      const res = await aiService.sendMessage(text);
      if (res.data.success) {
        setChatMessages((prev) => [...prev, res.data.userMessage, res.data.aiResponse]);
      }
    } catch (error) {
      console.error('Failed to send AI chat message:', error);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleClearChat = async () => {
    if (window.confirm('Clear your AI Coach chat conversation history?')) {
      try {
        await aiService.clearChat();
        setChatMessages([]);
      } catch (error) {
        console.error('Failed to clear chat history:', error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 bg-gradient-to-r from-emerald-950/20 via-slate-900/10 to-teal-950/20 border border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-1">
            <Activity className="w-3.5 h-3.5" /> Intelligence & Context Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="w-8 h-8 text-emerald-500" /> WellSync AI Coach
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gemini-powered personalized guidance analyzing your daily workouts, sleep, hydration, and mood metrics.
          </p>
        </div>

        <button
          onClick={fetchDailyInsight}
          disabled={loadingInsight}
          className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-semibold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadingInsight ? 'animate-spin' : ''}`} /> Refresh Daily Insight
        </button>
      </div>

      {/* Non-Medical Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3 text-amber-700 dark:text-amber-300 text-xs font-medium">
        <ShieldAlert className="w-4 h-4 flex-shrink-0" />
        <span>
          WellSync AI Coach provides lifestyle suggestions based on logged data. WellSync is not a medical application and does not provide medical diagnoses.
        </span>
      </div>

      {/* AI Daily Summary Report Card */}
      <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80">
        <h3 className="font-extrabold text-slate-900 dark:text-white text-lg flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-emerald-500" /> Synthesized Daily Insight
        </h3>

        {loadingInsight ? (
          <div className="py-8 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-emerald-500" />
            Generating personalized AI insight from today's metrics...
          </div>
        ) : (
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
            {dailyInsight}
          </div>
        )}
      </div>

      {/* Interactive AI Coach Chat Window */}
      <AICoachChatWindow
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        onClearChat={handleClearChat}
        loading={loadingChat}
      />
    </div>
  );
};

export default AICoachPage;

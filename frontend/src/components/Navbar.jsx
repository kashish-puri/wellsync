import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Activity,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  Sparkles,
  Heart,
  Droplet,
  CheckSquare,
  Target,
  Bot,
  Users,
  BookOpen,
  Dumbbell,
  Smile,
  Bed,
  ChevronDown,
  Search,
  Bell,
  Menu,
  X,
  Settings,
  ShieldCheck,
  Zap
} from 'lucide-react';


const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Dropdown & Menu States
  const [wellnessOpen, setWellnessOpen] = useState(false);
  const [routinesOpen, setRoutinesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const wellnessRef = useRef(null);
  const routinesRef = useRef(null);
  const userMenuRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wellnessRef.current && !wellnessRef.current.contains(event.target)) {
        setWellnessOpen(false);
      }
      if (routinesRef.current && !routinesRef.current.contains(event.target)) {
        setRoutinesOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setWellnessOpen(false);
    setRoutinesOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isWellnessActive = ['/workouts', '/mood', '/journal', '/sleep', '/water'].includes(location.pathname);
  const isRoutinesActive = ['/habits', '/goals', '/cycle'].includes(location.pathname);

  // Search Navigation options
  const searchRoutes = [
    { label: 'Dashboard Overview', path: '/', icon: Activity },
    { label: 'Workout Hub & Calories', path: '/workouts', icon: Dumbbell },
    { label: 'Mood & Emotional Tracker', path: '/mood', icon: Smile },
    { label: 'Private Daily Journal', path: '/journal', icon: BookOpen },
    { label: 'Sleep & Rest Analytics', path: '/sleep', icon: Bed },
    { label: 'Hydration & Water Tracker', path: '/water', icon: Droplet },
    { label: 'Habit & Streak Engine', path: '/habits', icon: CheckSquare },
    { label: 'Wellness Targets & Goals', path: '/goals', icon: Target },
    { label: 'Gemini AI Coach Chat', path: '/ai-coach', icon: Bot },
    { label: 'Women\'s Health & Cycle Tracker', path: '/cycle', icon: Heart },
    { label: 'Community & Victory Feed', path: '/community', icon: Users },
    { label: 'User Profile & Settings', path: '/profile', icon: UserIcon }
  ];

  const filteredSearch = searchRoutes.filter((r) =>
    r.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white text-[11px] font-semibold py-1 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>WellSync AI 2.0 Active — Powered by Gemini AI Engine & Multi-Module Sync</span>
        <span className="hidden sm:inline-block bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ml-1">
          Pro Edition
        </span>
      </div>

      {/* Main Glass Navigation Header */}
      <header className="sticky top-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            
            {/* Left: Brand Emblem Logo */}
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="relative p-2.5 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-all duration-300">
                  <Activity className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping"></span>
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full"></span>
                </div>
                <div>
                  <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white font-heading block leading-none">
                    Well<span className="gradient-text">Sync</span>
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mt-0.5">
                    AI Wellness Companion
                  </span>
                </div>
              </Link>

              {/* Center Desktop Category Navigation */}
              {user && (
                <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
                  {/* 1. Dashboard Overview */}
                  <Link
                    to="/"
                    className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-200 ${
                      location.pathname === '/'
                        ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold border border-slate-200 dark:border-slate-700 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Activity className={`w-4 h-4 ${location.pathname === '/' ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span>Dashboard</span>
                  </Link>

                  {/* 2. Wellness Tracking Dropdown */}
                  <div className="relative" ref={wellnessRef}>
                    <button
                      onClick={() => {
                        setWellnessOpen(!wellnessOpen);
                        setRoutinesOpen(false);
                      }}
                      className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-200 ${
                        isWellnessActive
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <Dumbbell className={`w-4 h-4 ${isWellnessActive ? 'text-emerald-500' : 'text-slate-400'}`} />
                      <span>Wellness Hub</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${wellnessOpen ? 'rotate-180 text-emerald-500' : 'text-slate-400'}`} />
                    </button>

                    {/* Wellness Dropdown Menu Card */}
                    {wellnessOpen && (
                      <div className="absolute top-full left-0 mt-2 w-56 glass-card bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 p-2 animate-fade-in space-y-1">
                        <Link
                          to="/workouts"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500"><Dumbbell className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Workout Hub</span><span className="text-[10px] text-slate-400 block">12 Exercise Categories</span></div>
                        </Link>
                        <Link
                          to="/mood"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-teal-500/10 text-teal-500"><Smile className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Mood Tracker</span><span className="text-[10px] text-slate-400 block">4-D Emotion & Stress</span></div>
                        </Link>
                        <Link
                          to="/journal"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500"><BookOpen className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Daily Journal</span><span className="text-[10px] text-slate-400 block">Search & Reflexions</span></div>
                        </Link>
                        <Link
                          to="/sleep"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500"><Bed className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Sleep Tracker</span><span className="text-[10px] text-slate-400 block">Rest & Target Trends</span></div>
                        </Link>
                        <Link
                          to="/water"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500"><Droplet className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Water Tracker</span><span className="text-[10px] text-slate-400 block">Liquid Presets</span></div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* 3. Routines & Goals Dropdown */}
                  <div className="relative" ref={routinesRef}>
                    <button
                      onClick={() => {
                        setRoutinesOpen(!routinesOpen);
                        setWellnessOpen(false);
                      }}
                      className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-200 ${
                        isRoutinesActive
                          ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold border border-purple-500/20'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <CheckSquare className={`w-4 h-4 ${isRoutinesActive ? 'text-purple-500' : 'text-slate-400'}`} />
                      <span>Routines & Goals</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${routinesOpen ? 'rotate-180 text-purple-500' : 'text-slate-400'}`} />
                    </button>

                    {/* Routines Dropdown Menu */}
                    {routinesOpen && (
                      <div className="absolute top-full left-0 mt-2 w-56 glass-card bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 p-2 animate-fade-in space-y-1">
                        <Link
                          to="/habits"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500"><CheckSquare className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Habit Tracker</span><span className="text-[10px] text-slate-400 block">Streak Engine 🔥</span></div>
                        </Link>
                        <Link
                          to="/goals"
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500"><Target className="w-4 h-4" /></div>
                          <div><span className="font-bold text-xs block">Wellness Goals</span><span className="text-[10px] text-slate-400 block">Milestones 🏆</span></div>
                        </Link>
                        {(!user?.gender || user?.gender === 'female' || user?.gender === 'non-binary') && (
                          <Link
                            to="/cycle"
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                          >
                            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500"><Heart className="w-4 h-4" /></div>
                            <div><span className="font-bold text-xs block">Cycle Tracker</span><span className="text-[10px] text-slate-400 block">Private Phase Predictions</span></div>
                          </Link>
                        )}
                        {(!user?.gender || user?.gender === 'male' || user?.gender === 'non-binary') && (
                          <Link
                            to="/vitality"
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200"
                          >
                            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500"><Zap className="w-4 h-4" /></div>
                            <div><span className="font-bold text-xs block">Vitality & Recovery</span><span className="text-[10px] text-slate-400 block">Athletic Strain & Muscle Score</span></div>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>


                  {/* 4. AI Coach (Highlighted Pill) */}
                  <Link
                    to="/ai-coach"
                    className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-200 ${
                      location.pathname === '/ai-coach'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold shadow-md shadow-emerald-500/20'
                        : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-500/20 border border-emerald-500/20'
                    }`}
                  >
                    <Bot className="w-4 h-4" />
                    <span>AI Coach</span>
                    <span className="text-[9px] bg-white/20 text-white px-1.5 py-0.2 rounded-md font-extrabold uppercase">
                      Gemini
                    </span>
                  </Link>

                  {/* 5. Community Hub */}
                  <Link
                    to="/community"
                    className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-200 ${
                      location.pathname === '/community'
                        ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold border border-slate-200 dark:border-slate-700'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Users className={`w-4 h-4 ${location.pathname === '/community' ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span>Community</span>
                  </Link>
                </nav>
              )}
            </div>

            {/* Right: Controls, Search, Theme, Profile */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Trigger Button */}
              {user && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 text-xs border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                  title="Search Modules (Ctrl + K)"
                >
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="hidden xl:inline text-slate-400">Search...</span>
                  <span className="hidden xl:inline bg-slate-200 dark:bg-slate-800 text-[10px] font-bold px-1.5 py-0.5 rounded text-slate-500">
                    ⌘K
                  </span>
                </button>
              )}

              {/* Theme Switcher Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>

              {user ? (
                <div className="relative" ref={userMenuRef}>
                  {/* User Avatar Button */}
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700/80 transition-all"
                  >
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-xl object-cover" />
                    ) : (
                      <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="hidden sm:inline font-bold text-xs text-slate-800 dark:text-slate-200">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* User Profile Dropdown Card */}
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 glass-card bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 p-3 animate-fade-in space-y-2">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white block">{user.name}</span>
                        <span className="text-xs text-slate-400 block truncate mt-0.5">{user.email}</span>
                      </div>

                      <div className="space-y-1 pt-1">
                        <Link
                          to="/profile"
                          className="flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <UserIcon className="w-4 h-4 text-emerald-500" />
                          <span>My Account Profile</span>
                        </Link>
                        <Link
                          to="/ai-coach"
                          className="flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <Bot className="w-4 h-4 text-teal-500" />
                          <span>AI Coach Recommendations</span>
                        </Link>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-500 transition-colors"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-xl shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.02]"
                  >
                    Get Started
                  </Link>
                </div>
              )}

              {/* Mobile Drawer Trigger Button */}
              {user && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Full Navigation Drawer */}
        {mobileMenuOpen && user && (
          <div className="md:hidden p-4 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl animate-fade-in space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link to="/" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-500" /> Dashboard</Link>
              <Link to="/workouts" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Dumbbell className="w-4 h-4 text-emerald-500" /> Workouts</Link>
              <Link to="/mood" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Smile className="w-4 h-4 text-teal-500" /> Mood</Link>
              <Link to="/journal" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><BookOpen className="w-4 h-4 text-cyan-500" /> Journal</Link>
              <Link to="/sleep" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Bed className="w-4 h-4 text-indigo-500" /> Sleep</Link>
              <Link to="/water" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Droplet className="w-4 h-4 text-blue-500" /> Water</Link>
              <Link to="/habits" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><CheckSquare className="w-4 h-4 text-purple-500" /> Habits</Link>
              <Link to="/goals" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Target className="w-4 h-4 text-emerald-500" /> Goals</Link>
              <Link to="/ai-coach" className="p-3 rounded-xl bg-emerald-500 text-white flex items-center gap-2 font-bold"><Bot className="w-4 h-4" /> AI Coach</Link>
              <Link to="/cycle" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2"><Heart className="w-4 h-4 text-rose-500" /> Cycle</Link>
              <Link to="/community" className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center gap-2 col-span-2"><Users className="w-4 h-4 text-indigo-500" /> Community Hub</Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Quick Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="glass-card w-full max-w-lg bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Search className="w-5 h-5 text-emerald-500" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to module (e.g. Sleep, Workouts, AI Coach)..."
                className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-sm font-semibold"
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-2 max-h-72 overflow-y-auto space-y-1">
              {filteredSearch.length > 0 ? (
                filteredSearch.map((r, idx) => {
                  const IconComp = r.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(r.path);
                      }}
                      className="w-full p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 flex items-center justify-between text-left transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{r.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Open ➔</span>
                    </button>
                  );
                })
              ) : (
                <p className="p-6 text-center text-xs text-slate-400 italic">No modules matched "{searchQuery}"</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

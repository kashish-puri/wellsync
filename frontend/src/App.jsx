import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import WorkoutHub from './pages/WorkoutHub';
import MoodTracker from './pages/MoodTracker';
import DailyJournal from './pages/DailyJournal';
import SleepTracker from './pages/SleepTracker';
import WaterTracker from './pages/WaterTracker';
import HabitTracker from './pages/HabitTracker';
import GoalsPage from './pages/GoalsPage';
import AICoachPage from './pages/AICoachPage';
import CycleTracker from './pages/CycleTracker';
import CommunityHub from './pages/CommunityHub';
import VitalityHub from './pages/VitalityHub';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
            <Navbar />
            <main className="pb-12">
              <Routes>
                {/* Public Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/workouts" element={<WorkoutHub />} />
                  <Route path="/mood" element={<MoodTracker />} />
                  <Route path="/journal" element={<DailyJournal />} />
                  <Route path="/sleep" element={<SleepTracker />} />
                  <Route path="/water" element={<WaterTracker />} />
                  <Route path="/habits" element={<HabitTracker />} />
                  <Route path="/goals" element={<GoalsPage />} />
                  <Route path="/ai-coach" element={<AICoachPage />} />
                  <Route path="/cycle" element={<CycleTracker />} />
                  <Route path="/vitality" element={<VitalityHub />} />
                  <Route path="/community" element={<CommunityHub />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>













                {/* Fallback Route */}
                <Route path="*" element={<Login />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

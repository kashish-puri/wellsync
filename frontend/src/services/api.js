import axios from 'axios';

// Create configured Axios instance
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Automatically attach JWT Bearer token if present
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('wellsync_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle global 401 unauthorized errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired - clear local storage
      localStorage.removeItem('wellsync_token');
      localStorage.removeItem('wellsync_user');
    }
    return Promise.reject(error);
  }
);

// Auth Service Endpoints
export const authService = {
  register: (userData) => API.post('/auth/register', userData),
  login: (credentials) => API.post('/auth/login', credentials),
  getMe: () => API.get('/auth/me'),
  updateProfile: (profileData) => API.put('/auth/profile', profileData)
};

// Dashboard Service Endpoints
export const dashboardService = {
  getToday: () => API.get('/dashboard/today'),
  logWater: (amount, action = 'add') => API.post('/dashboard/water/log', { amount, action }),
  quickLog: (logData) => API.post('/dashboard/quick-log', logData),
  getWeeklyCharts: () => API.get('/dashboard/weekly-charts')
};

// Workout Service Endpoints
export const workoutService = {
  getWorkouts: (type = 'All') => API.get('/workouts', { params: { type } }),
  createWorkout: (workoutData) => API.post('/workouts', workoutData),
  getWorkoutById: (id) => API.get(`/workouts/${id}`),
  updateWorkout: (id, workoutData) => API.put(`/workouts/${id}`, workoutData),
  deleteWorkout: (id) => API.delete(`/workouts/${id}`),
  getStats: () => API.get('/workouts/stats/summary')
};

// Mood Service Endpoints
export const moodService = {
  getLogs: () => API.get('/moods'),
  createLog: (moodData) => API.post('/moods', moodData),
  deleteLog: (id) => API.delete(`/moods/${id}`),
  getAnalytics: () => API.get('/moods/analytics')
};

// Journal Service Endpoints
export const journalService = {
  getJournals: (q = '', tag = 'All') => API.get('/journals', { params: { q, tag } }),
  createJournal: (journalData) => API.post('/journals', journalData),
  getJournalById: (id) => API.get(`/journals/${id}`),
  updateJournal: (id, journalData) => API.put(`/journals/${id}`, journalData),
  deleteJournal: (id) => API.delete(`/journals/${id}`)
};

// Sleep Service Endpoints
export const sleepService = {
  getLogs: () => API.get('/sleep'),
  createLog: (sleepData) => API.post('/sleep', sleepData),
  deleteLog: (id) => API.delete(`/sleep/${id}`),
  getAnalytics: () => API.get('/sleep/analytics')
};

// Water Service Endpoints
export const waterService = {
  getLogs: () => API.get('/water'),
  addWater: (amountMl, containerType = 'Glass (250mL)') => API.post('/water/add', { amountMl, containerType }),
  updateGoal: (waterGoal) => API.put('/water/goal', { waterGoal }),
  deleteLog: (id) => API.delete(`/water/${id}`),
  getAnalytics: () => API.get('/water/analytics')
};

// Habit Service Endpoints
export const habitService = {
  getHabits: () => API.get('/habits'),
  createHabit: (habitData) => API.post('/habits', habitData),
  toggleHabit: (id, date) => API.post(`/habits/${id}/toggle`, { date }),
  updateHabit: (id, habitData) => API.put(`/habits/${id}`, habitData),
  deleteHabit: (id) => API.delete(`/habits/${id}`),
  getStats: () => API.get('/habits/stats/summary')
};

// Goal Service Endpoints
export const goalService = {
  getGoals: (category = 'All', status = 'All') => API.get('/goals', { params: { category, status } }),
  createGoal: (goalData) => API.post('/goals', goalData),
  updateProgress: (id, progressData) => API.put(`/goals/${id}/progress`, progressData),
  updateGoal: (id, goalData) => API.put(`/goals/${id}`, goalData),
  deleteGoal: (id) => API.delete(`/goals/${id}`),
  getStats: () => API.get('/goals/stats/summary')
};

// AI Coach Service Endpoints
export const aiService = {
  getDailyInsight: () => API.get('/ai/daily-insight'),
  getChatHistory: () => API.get('/ai/chat'),
  sendMessage: (message) => API.post('/ai/chat', { message }),
  clearChat: () => API.delete('/ai/chat')
};

// Cycle / Women's Health Service Endpoints
export const cycleService = {
  getSummary: () => API.get('/cycle'),
  createLog: (cycleData) => API.post('/cycle', cycleData),
  updateSettings: (settingsData) => API.put('/cycle/settings', settingsData),
  deleteLog: (id) => API.delete(`/cycle/${id}`)
};

// Community Service Endpoints
export const communityService = {
  getPosts: (category = 'All') => API.get('/community/posts', { params: { category } }),
  createPost: (postData) => API.post('/community/posts', postData),
  toggleLike: (id) => API.post(`/community/posts/${id}/like`),
  addComment: (id, text) => API.post(`/community/posts/${id}/comments`, { text }),
  deletePost: (id) => API.delete(`/community/posts/${id}`),
  getChallenges: () => API.get('/community/challenges'),
  joinChallenge: (id) => API.post(`/community/challenges/${id}/join`)
};

// Vitality Service Endpoints (Male Athletic Recovery)
export const vitalityService = {
  getSummary: () => API.get('/vitality'),
  createLog: (vitalityData) => API.post('/vitality', vitalityData),
  deleteLog: (id) => API.delete(`/vitality/${id}`)
};

export default API;













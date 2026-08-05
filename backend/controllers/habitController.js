import Habit from '../models/Habit.js';
import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = (dateObj = new Date()) => {
  const d = new Date(dateObj);
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

// Helper to calculate consecutive day streak
const calculateStreak = (completedDates) => {
  if (!completedDates || completedDates.length === 0) return 0;

  const sortedDates = [...completedDates].sort().reverse();
  const todayStr = getTodayString();
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = getTodayString(yesterday);

  // Check if completed today or yesterday to maintain active streak
  if (!sortedDates.includes(todayStr) && !sortedDates.includes(yesterdayStr)) {
    return 0;
  }

  let streak = 0;
  let checkDate = new Date();
  if (!sortedDates.includes(todayStr) && sortedDates.includes(yesterdayStr)) {
    checkDate = yesterday;
  }

  while (true) {
    const checkStr = getTodayString(checkDate);
    if (sortedDates.includes(checkStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

/**
 * @desc    Get user habits and today's completion status
 * @route   GET /api/habits
 * @access  Private
 */
export const getHabits = async (req, res, next) => {
  try {
    const habits = await Habit.find({ user: req.user._id, isArchived: false }).sort({ createdAt: -1 });
    const todayStr = getTodayString();

    const formattedHabits = habits.map((h) => {
      const isCompletedToday = h.completedDates.includes(todayStr);
      return {
        ...h.toObject(),
        isCompletedToday
      };
    });

    res.json({
      success: true,
      count: formattedHabits.length,
      data: formattedHabits
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new habit
 * @route   POST /api/habits
 * @access  Private
 */
export const createHabit = async (req, res, next) => {
  try {
    const { title, category, icon, frequency } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a habit title'
      });
    }

    const habit = await Habit.create({
      user: req.user._id,
      title: title.trim(),
      category: category || 'Health',
      icon: icon || '⚡',
      frequency: frequency || 'Daily'
    });

    res.status(201).json({
      success: true,
      message: 'Habit created successfully!',
      data: habit
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle habit completion for today & sync DailyLog
 * @route   POST /api/habits/:id/toggle
 * @access  Private
 */
export const toggleHabitCompletion = async (req, res, next) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    const targetDate = req.body.date || getTodayString();

    let isCompletedNow = false;
    if (habit.completedDates.includes(targetDate)) {
      // Remove completion
      habit.completedDates = habit.completedDates.filter((d) => d !== targetDate);
    } else {
      // Add completion
      habit.completedDates.push(targetDate);
      isCompletedNow = true;
    }

    // Recalculate streak
    habit.currentStreak = calculateStreak(habit.completedDates);
    if (habit.currentStreak > habit.longestStreak) {
      habit.longestStreak = habit.currentStreak;
    }

    await habit.save();

    // Automatically sync today's DailyLog
    const todayStr = getTodayString();
    const allUserHabits = await Habit.find({ user: req.user._id, isArchived: false });
    const habitsTotal = allUserHabits.length || 1;
    const habitsCompleted = allUserHabits.filter((h) => h.completedDates.includes(todayStr)).length;

    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });
    if (!todayLog) {
      todayLog = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    todayLog.habitsCompleted = habitsCompleted;
    todayLog.habitsTotal = habitsTotal;
    await todayLog.save();

    res.json({
      success: true,
      isCompleted: isCompletedNow,
      currentStreak: habit.currentStreak,
      habit,
      dailyLog: todayLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update habit details
 * @route   PUT /api/habits/:id
 * @access  Private
 */
export const updateHabit = async (req, res, next) => {
  try {
    let habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    habit.title = req.body.title ? req.body.title.trim() : habit.title;
    habit.category = req.body.category || habit.category;
    habit.icon = req.body.icon || habit.icon;
    habit.frequency = req.body.frequency || habit.frequency;

    const updatedHabit = await habit.save();

    res.json({
      success: true,
      data: updatedHabit
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete habit
 * @route   DELETE /api/habits/:id
 * @access  Private
 */
export const deleteHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    res.json({
      success: true,
      message: 'Habit deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get habit statistics & streak analytics
 * @route   GET /api/habits/stats/summary
 * @access  Private
 */
export const getHabitStats = async (req, res, next) => {
  try {
    const habits = await Habit.find({ user: req.user._id, isArchived: false });
    const todayStr = getTodayString();

    const totalHabits = habits.length;
    const completedToday = habits.filter((h) => h.completedDates.includes(todayStr)).length;
    const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
    const maxStreak = habits.length > 0 ? Math.max(...habits.map((h) => h.currentStreak)) : 0;

    res.json({
      success: true,
      data: {
        totalHabits,
        completedToday,
        completionRate,
        maxStreak
      }
    });
  } catch (error) {
    next(error);
  }
};

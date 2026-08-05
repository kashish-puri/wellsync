import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = () => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/**
 * @desc    Get today's dashboard log (or auto-initialize if not exists)
 * @route   GET /api/dashboard/today
 * @access  Private
 */
export const getTodaySummary = async (req, res, next) => {
  try {
    const todayStr = getTodayString();

    let log = await DailyLog.findOne({
      user: req.user._id,
      date: todayStr
    });

    // If no log exists for today, create an initial one
    if (!log) {
      log = await DailyLog.create({
        user: req.user._id,
        date: todayStr,
        waterIntake: 0,
        waterGoal: 2500,
        sleepHours: 0,
        moodScore: 7,
        workoutMinutes: 0,
        caloriesBurned: 0,
        habitsCompleted: 0,
        habitsTotal: 5
      });
    }

    res.json({
      success: true,
      data: log
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Quick log water intake (e.g. +250ml)
 * @route   POST /api/dashboard/water/log
 * @access  Private
 */
export const logWaterIntake = async (req, res, next) => {
  try {
    const { amount, action } = req.body; // action: 'add' (default) or 'set'
    const todayStr = getTodayString();

    let log = await DailyLog.findOne({
      user: req.user._id,
      date: todayStr
    });

    if (!log) {
      log = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    const waterAmount = parseInt(amount, 10) || 250;

    if (action === 'set') {
      log.waterIntake = Math.max(0, waterAmount);
    } else {
      log.waterIntake = Math.max(0, log.waterIntake + waterAmount);
    }

    await log.save();

    res.json({
      success: true,
      message: `Water intake updated to ${log.waterIntake} mL`,
      data: log
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Quick log daily wellness metrics (sleep, mood, workouts)
 * @route   POST /api/dashboard/quick-log
 * @access  Private
 */
export const updateQuickLog = async (req, res, next) => {
  try {
    const { sleepHours, sleepQuality, moodScore, workoutMinutes, caloriesBurned, habitsCompleted } = req.body;
    const todayStr = getTodayString();

    let log = await DailyLog.findOne({
      user: req.user._id,
      date: todayStr
    });

    if (!log) {
      log = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    if (sleepHours !== undefined) log.sleepHours = Number(sleepHours);
    if (sleepQuality !== undefined) log.sleepQuality = sleepQuality;
    if (moodScore !== undefined) log.moodScore = Number(moodScore);
    if (workoutMinutes !== undefined) log.workoutMinutes = Number(workoutMinutes);
    if (caloriesBurned !== undefined) log.caloriesBurned = Number(caloriesBurned);
    if (habitsCompleted !== undefined) log.habitsCompleted = Number(habitsCompleted);

    await log.save();

    res.json({
      success: true,
      message: 'Dashboard metrics updated successfully',
      data: log
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get 7-day historical wellness trends for Recharts
 * @route   GET /api/dashboard/weekly-charts
 * @access  Private
 */
export const getWeeklyCharts = async (req, res, next) => {
  try {
    // Fetch last 7 logs for user sorted ascending by date
    const logs = await DailyLog.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(7);

    // Reverse to chronological order
    const chronologicalLogs = logs.reverse();

    // Map into clean chart data format
    const chartData = chronologicalLogs.map((item) => {
      // Format YYYY-MM-DD into short Day Name (e.g. "Mon", "Tue")
      const dateObj = new Date(item.date);
      const dayName = isNaN(dateObj.getTime())
        ? item.date
        : dateObj.toLocaleDateString('en-US', { weekday: 'short' });

      return {
        date: item.date,
        day: dayName,
        wellnessScore: item.wellnessScore,
        waterIntake: item.waterIntake,
        sleepHours: item.sleepHours,
        moodScore: item.moodScore,
        workoutMinutes: item.workoutMinutes,
        caloriesBurned: item.caloriesBurned,
        habitsCompleted: item.habitsCompleted
      };
    });

    res.json({
      success: true,
      count: chartData.length,
      data: chartData
    });
  } catch (error) {
    next(error);
  }
};

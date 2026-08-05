import SleepLog from '../models/SleepLog.js';
import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = () => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/**
 * @desc    Get sleep log history for current user
 * @route   GET /api/sleep
 * @access  Private
 */
export const getSleepLogs = async (req, res, next) => {
  try {
    const logs = await SleepLog.find({ user: req.user._id }).sort({ date: -1 });

    res.json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Log a new sleep entry & auto-update today's DailyLog
 * @route   POST /api/sleep
 * @access  Private
 */
export const createSleepLog = async (req, res, next) => {
  try {
    const { sleepTime, wakeTime, quality, interruptions, notes } = req.body;

    if (!sleepTime || !wakeTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both sleep bedtime and wake time'
      });
    }

    const start = new Date(sleepTime);
    const end = new Date(wakeTime);

    // Calculate duration in hours
    let diffMs = end.getTime() - start.getTime();
    if (diffMs < 0) {
      // Handle overnight time roll
      diffMs += 24 * 60 * 60 * 1000;
    }

    const durationHours = Math.min(24, Math.max(0.5, Math.round((diffMs / (1000 * 60 * 60)) * 10) / 10));

    // 1. Create Sleep Log Document
    const sleepLog = await SleepLog.create({
      user: req.user._id,
      sleepTime: start,
      wakeTime: end,
      durationHours,
      quality: quality || 'Good',
      interruptions: Number(interruptions) || 0,
      notes: notes || ''
    });

    // 2. Automatically sync today's DailyLog
    const todayStr = getTodayString();
    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });

    if (!todayLog) {
      todayLog = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    todayLog.sleepHours = durationHours;
    todayLog.sleepQuality = quality || 'Good';
    await todayLog.save();

    res.status(201).json({
      success: true,
      message: 'Sleep log recorded successfully!',
      data: sleepLog,
      dailyLog: todayLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a sleep log entry
 * @route   DELETE /api/sleep/:id
 * @access  Private
 */
export const deleteSleepLog = async (req, res, next) => {
  try {
    const sleepLog = await SleepLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!sleepLog) {
      return res.status(404).json({ success: false, message: 'Sleep log entry not found' });
    }

    res.json({
      success: true,
      message: 'Sleep log deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get sleep analytics (average duration, quality breakdown)
 * @route   GET /api/sleep/analytics
 * @access  Private
 */
export const getSleepAnalytics = async (req, res, next) => {
  try {
    const logs = await SleepLog.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(14);

    const chronologicalLogs = logs.reverse();

    const totalLogs = logs.length;
    const avgDuration = totalLogs > 0
      ? (logs.reduce((sum, item) => sum + item.durationHours, 0) / totalLogs).toFixed(1)
      : 7.5;

    // Quality breakdown
    const qualityCounts = { Excellent: 0, Good: 0, Fair: 0, Poor: 0 };
    logs.forEach((item) => {
      if (qualityCounts[item.quality] !== undefined) {
        qualityCounts[item.quality]++;
      }
    });

    res.json({
      success: true,
      data: {
        avgDuration,
        qualityCounts,
        logs: chronologicalLogs
      }
    });
  } catch (error) {
    next(error);
  }
};

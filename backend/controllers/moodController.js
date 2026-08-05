import MoodLog from '../models/MoodLog.js';
import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = () => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/**
 * @desc    Get mood log history for current user
 * @route   GET /api/moods
 * @access  Private
 */
export const getMoodLogs = async (req, res, next) => {
  try {
    const logs = await MoodLog.find({ user: req.user._id }).sort({ date: -1 });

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
 * @desc    Log new mood entry & sync with today's DailyLog
 * @route   POST /api/moods
 * @access  Private
 */
export const createMoodLog = async (req, res, next) => {
  try {
    const { moodScore, energyLevel, stressLevel, anxietyLevel, triggers, notes } = req.body;

    // 1. Create Mood Log Document
    const moodLog = await MoodLog.create({
      user: req.user._id,
      moodScore: Number(moodScore) || 7,
      energyLevel: Number(energyLevel) || 7,
      stressLevel: Number(stressLevel) || 3,
      anxietyLevel: Number(anxietyLevel) || 2,
      triggers: Array.isArray(triggers) ? triggers : [],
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

    todayLog.moodScore = Number(moodScore) || 7;
    await todayLog.save();

    res.status(201).json({
      success: true,
      message: 'Mood logged successfully!',
      data: moodLog,
      dailyLog: todayLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a mood log entry
 * @route   DELETE /api/moods/:id
 * @access  Private
 */
export const deleteMoodLog = async (req, res, next) => {
  try {
    const moodLog = await MoodLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!moodLog) {
      return res.status(404).json({ success: false, message: 'Mood log entry not found' });
    }

    res.json({
      success: true,
      message: 'Mood log deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get mood analytics (average mood, stress, energy correlation)
 * @route   GET /api/moods/analytics
 * @access  Private
 */
export const getMoodAnalytics = async (req, res, next) => {
  try {
    const logs = await MoodLog.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(14); // Last 14 entries

    const chronologicalLogs = logs.reverse();

    // Averages
    const totalLogs = logs.length;
    const avgMood = totalLogs > 0 ? (logs.reduce((sum, item) => sum + item.moodScore, 0) / totalLogs).toFixed(1) : 7.0;
    const avgEnergy = totalLogs > 0 ? (logs.reduce((sum, item) => sum + item.energyLevel, 0) / totalLogs).toFixed(1) : 7.0;
    const avgStress = totalLogs > 0 ? (logs.reduce((sum, item) => sum + item.stressLevel, 0) / totalLogs).toFixed(1) : 3.0;

    // Top Triggers Count
    const triggerCounts = {};
    logs.forEach((log) => {
      if (Array.isArray(log.triggers)) {
        log.triggers.forEach((t) => {
          triggerCounts[t] = (triggerCounts[t] || 0) + 1;
        });
      }
    });

    const topTriggers = Object.keys(triggerCounts)
      .map((key) => ({ name: key, count: triggerCounts[key] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        averages: { avgMood, avgEnergy, avgStress },
        topTriggers,
        logs: chronologicalLogs
      }
    });
  } catch (error) {
    next(error);
  }
};

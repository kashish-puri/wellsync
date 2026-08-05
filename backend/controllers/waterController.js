import WaterLog from '../models/WaterLog.js';
import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = () => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/**
 * @desc    Get water logs history & today's summary
 * @route   GET /api/water
 * @access  Private
 */
export const getWaterLogs = async (req, res, next) => {
  try {
    const todayStr = getTodayString();
    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });

    if (!todayLog) {
      todayLog = await DailyLog.create({
        user: req.user._id,
        date: todayStr
      });
    }

    const logs = await WaterLog.find({ user: req.user._id }).sort({ date: -1 });

    res.json({
      success: true,
      todayIntake: todayLog.waterIntake,
      goal: todayLog.waterGoal || 2500,
      logs
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Quick-log water intake & sync with today's DailyLog
 * @route   POST /api/water/add
 * @access  Private
 */
export const addWaterLog = async (req, res, next) => {
  try {
    const { amountMl, containerType } = req.body;
    const amount = Number(amountMl) || 250;

    // 1. Create Water Log Document
    const waterLog = await WaterLog.create({
      user: req.user._id,
      amountMl: amount,
      containerType: containerType || 'Glass (250mL)'
    });

    // 2. Automatically sync with today's DailyLog
    const todayStr = getTodayString();
    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });

    if (!todayLog) {
      todayLog = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    todayLog.waterIntake += amount;
    await todayLog.save();

    res.status(201).json({
      success: true,
      message: `Added ${amount} mL water`,
      data: waterLog,
      todayIntake: todayLog.waterIntake,
      dailyLog: todayLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update daily water goal
 * @route   PUT /api/water/goal
 * @access  Private
 */
export const updateWaterGoal = async (req, res, next) => {
  try {
    const { waterGoal } = req.body;
    const goalAmount = Number(waterGoal) || 2500;

    const todayStr = getTodayString();
    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });

    if (!todayLog) {
      todayLog = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    todayLog.waterGoal = goalAmount;
    await todayLog.save();

    res.json({
      success: true,
      message: `Hydration goal set to ${goalAmount} mL`,
      goal: todayLog.waterGoal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a water intake log entry
 * @route   DELETE /api/water/:id
 * @access  Private
 */
export const deleteWaterLog = async (req, res, next) => {
  try {
    const waterLog = await WaterLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!waterLog) {
      return res.status(404).json({ success: false, message: 'Water log entry not found' });
    }

    res.json({
      success: true,
      message: 'Water log entry deleted'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get 7-day hydration analytics for Recharts
 * @route   GET /api/water/analytics
 * @access  Private
 */
export const getWaterAnalytics = async (req, res, next) => {
  try {
    const logs = await DailyLog.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(7);

    const chronologicalLogs = logs.reverse();

    const chartData = chronologicalLogs.map((item) => {
      const d = new Date(item.date);
      const day = isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US', { weekday: 'short' });
      return {
        day,
        intake: item.waterIntake,
        goal: item.waterGoal || 2500
      };
    });

    res.json({
      success: true,
      data: chartData
    });
  } catch (error) {
    next(error);
  }
};

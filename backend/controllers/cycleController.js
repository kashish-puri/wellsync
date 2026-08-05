import CycleLog from '../models/CycleLog.js';
import User from '../models/User.js';

// Helper to compute cycle phase and next period prediction
const computeCyclePredictions = (latestLog, rawCycleLength = 28, rawPeriodLength = 5) => {
  const cycleLength = Number(rawCycleLength) || 28;
  const periodLength = Number(rawPeriodLength) || 5;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Fallback to today if no log has been recorded yet
  const start = latestLog && latestLog.startDate ? new Date(latestLog.startDate) : new Date(today);
  start.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - start.getTime();
  const daysDiff = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const dayInCycle = (daysDiff % cycleLength) + 1;

  let currentPhase = 'Luteal Phase';
  if (dayInCycle <= periodLength) {
    currentPhase = 'Menstrual Phase';
  } else if (dayInCycle <= 13) {
    currentPhase = 'Follicular Phase';
  } else if (dayInCycle <= 15) {
    currentPhase = 'Ovulatory Phase';
  } else {
    currentPhase = 'Luteal Phase';
  }

  // Linear Next Period Date Calculation (cycleLength is numeric)
  let nextPeriodDate = new Date(start);
  nextPeriodDate.setDate(nextPeriodDate.getDate() + cycleLength);

  // Advance to future date if necessary
  while (nextPeriodDate.getTime() <= today.getTime()) {
    nextPeriodDate.setDate(nextPeriodDate.getDate() + cycleLength);
  }

  const daysUntilPeriod = Math.max(
    0,
    Math.ceil((nextPeriodDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  // Calculate Estimated Ovulation Date (14 days before next period)
  const ovulationDate = new Date(nextPeriodDate);
  ovulationDate.setDate(ovulationDate.getDate() - 14);

  return {
    currentPhase: latestLog ? currentPhase : 'Cycle Active',
    dayInCycle: latestLog ? dayInCycle : 1,
    nextPeriodDate: nextPeriodDate.toISOString().split('T')[0],
    ovulationDate: ovulationDate.toISOString().split('T')[0],
    daysUntilPeriod
  };
};

/**
 * @desc    Get cycle history, current phase & next predictions
 * @route   GET /api/cycle
 * @access  Private
 */
export const getCycleSummary = async (req, res, next) => {
  try {
    const [user, logs] = await Promise.all([
      User.findById(req.user._id),
      CycleLog.find({ user: req.user._id }).sort({ startDate: -1 })
    ]);

    const latestLog = logs.length > 0 ? logs[0] : null;

    const cycleLength = user?.cycleLength || 28;
    const periodLength = user?.periodLength || 5;

    const predictions = computeCyclePredictions(latestLog, cycleLength, periodLength);

    res.json({
      success: true,
      cycleLength,
      periodLength,
      predictions,
      logs
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Log a new cycle entry with symptoms
 * @route   POST /api/cycle
 * @access  Private
 */
export const createCycleLog = async (req, res, next) => {
  try {
    const { startDate, endDate, flow, symptoms, notes } = req.body;

    if (!startDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide period start date'
      });
    }

    const cycleLog = await CycleLog.create({
      user: req.user._id,
      startDate: new Date(startDate),
      endDate: endDate ? new Date(endDate) : null,
      flow: flow || 'Medium',
      symptoms: Array.isArray(symptoms) ? symptoms : [],
      notes: notes || ''
    });

    res.status(201).json({
      success: true,
      message: 'Cycle log recorded successfully!',
      data: cycleLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update cycle settings (average length & period length)
 * @route   PUT /api/cycle/settings
 * @access  Private
 */
export const updateCycleSettings = async (req, res, next) => {
  try {
    const { cycleLength, periodLength, startDate } = req.body;

    const user = await User.findById(req.user._id);
    if (cycleLength) user.cycleLength = Number(cycleLength);
    if (periodLength) user.periodLength = Number(periodLength);

    await user.save();

    // If user provided or updated startDate in settings, save/update a CycleLog entry
    if (startDate) {
      await CycleLog.create({
        user: req.user._id,
        startDate: new Date(startDate),
        flow: 'Medium',
        notes: 'Updated via cycle settings'
      });
    }

    const logs = await CycleLog.find({ user: req.user._id }).sort({ startDate: -1 });
    const latestLog = logs.length > 0 ? logs[0] : null;
    const predictions = computeCyclePredictions(latestLog, user.cycleLength, user.periodLength);

    res.json({
      success: true,
      message: 'Cycle settings updated successfully',
      cycleLength: user.cycleLength,
      periodLength: user.periodLength,
      predictions,
      logs
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete cycle log entry
 * @route   DELETE /api/cycle/:id
 * @access  Private
 */
export const deleteCycleLog = async (req, res, next) => {
  try {
    const cycleLog = await CycleLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!cycleLog) {
      return res.status(404).json({ success: false, message: 'Cycle log entry not found' });
    }

    res.json({
      success: true,
      message: 'Cycle log entry deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

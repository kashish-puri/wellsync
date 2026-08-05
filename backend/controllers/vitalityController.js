import VitalityLog from '../models/VitalityLog.js';

/**
 * @desc    Get user vitality history & latest recovery score
 * @route   GET /api/vitality
 * @access  Private
 */
export const getVitalitySummary = async (req, res, next) => {
  try {
    const logs = await VitalityLog.find({ user: req.user._id }).sort({ date: -1 });

    const latestLog = logs.length > 0 ? logs[0] : null;

    // Calculate baseline recovery score
    let recoveryScore = 80;
    if (latestLog) {
      const sorenessPenalty = latestLog.muscleSoreness === 'Severe' ? 25 : latestLog.muscleSoreness === 'Moderate' ? 15 : 5;
      recoveryScore = Math.min(100, Math.max(20, (latestLog.energyLevel * 10) - sorenessPenalty));
    }

    res.json({
      success: true,
      recoveryScore,
      latestLog,
      logs
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Log a new vitality & muscle recovery entry
 * @route   POST /api/vitality
 * @access  Private
 */
export const createVitalityLog = async (req, res, next) => {
  try {
    const { energyLevel, muscleSoreness, strengthTrainingVolume, notes } = req.body;

    const sorenessPenalty = muscleSoreness === 'Severe' ? 25 : muscleSoreness === 'Moderate' ? 15 : 5;
    const recoveryScore = Math.min(100, Math.max(20, (Number(energyLevel || 7) * 10) - sorenessPenalty));

    const vitalityLog = await VitalityLog.create({
      user: req.user._id,
      energyLevel: Number(energyLevel) || 7,
      muscleSoreness: muscleSoreness || 'Mild',
      strengthTrainingVolume: Number(strengthTrainingVolume) || 0,
      recoveryScore,
      notes: notes || ''
    });

    res.status(201).json({
      success: true,
      message: 'Vitality & Athletic Recovery logged!',
      data: vitalityLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete vitality log entry
 * @route   DELETE /api/vitality/:id
 * @access  Private
 */
export const deleteVitalityLog = async (req, res, next) => {
  try {
    const log = await VitalityLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Log entry not found' });
    }

    res.json({
      success: true,
      message: 'Vitality log entry deleted'
    });
  } catch (error) {
    next(error);
  }
};

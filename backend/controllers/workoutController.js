import Workout from '../models/Workout.js';
import DailyLog from '../models/DailyLog.js';

// Helper to get formatted ISO date string (YYYY-MM-DD)
const getTodayString = () => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

/**
 * @desc    Get all workout logs for current user (with optional type filter)
 * @route   GET /api/workouts
 * @access  Private
 */
export const getWorkouts = async (req, res, next) => {
  try {
    const { type } = req.query;
    const query = { user: req.user._id };

    if (type && type !== 'All') {
      query.type = type;
    }

    const workouts = await Workout.find(query).sort({ date: -1 });

    res.json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create/log a new workout entry & update today's DailyLog
 * @route   POST /api/workouts
 * @access  Private
 */
export const createWorkout = async (req, res, next) => {
  try {
    const {
      type,
      name,
      durationMinutes,
      caloriesBurned,
      intensity,
      moodBefore,
      moodAfter,
      notes,
      imageUrl
    } = req.body;

    if (!name || !durationMinutes) {
      return res.status(400).json({
        success: false,
        message: 'Please provide workout title and duration in minutes'
      });
    }

    // 1. Create Workout Document
    const workout = await Workout.create({
      user: req.user._id,
      type: type || 'Gym',
      name,
      durationMinutes: Number(durationMinutes),
      caloriesBurned: Number(caloriesBurned) || 0,
      intensity: intensity || 'Medium',
      moodBefore: Number(moodBefore) || 7,
      moodAfter: Number(moodAfter) || 8,
      notes: notes || '',
      imageUrl: imageUrl || ''
    });

    // 2. Automatically sync with today's DailyLog for dynamic Wellness Score update
    const todayStr = getTodayString();
    let todayLog = await DailyLog.findOne({ user: req.user._id, date: todayStr });

    if (!todayLog) {
      todayLog = new DailyLog({
        user: req.user._id,
        date: todayStr
      });
    }

    todayLog.workoutMinutes += Number(durationMinutes);
    todayLog.caloriesBurned += Number(caloriesBurned) || 0;

    if (moodAfter) {
      todayLog.moodScore = Number(moodAfter);
    }

    await todayLog.save();

    res.status(201).json({
      success: true,
      message: 'Workout logged successfully!',
      data: workout,
      dailyLog: todayLog
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single workout log details
 * @route   GET /api/workouts/:id
 * @access  Private
 */
export const getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout log not found' });
    }

    res.json({
      success: true,
      data: workout
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing workout log
 * @route   PUT /api/workouts/:id
 * @access  Private
 */
export const updateWorkout = async (req, res, next) => {
  try {
    let workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout log not found' });
    }

    // Update fields
    workout.name = req.body.name || workout.name;
    workout.type = req.body.type || workout.type;
    workout.durationMinutes = req.body.durationMinutes !== undefined ? Number(req.body.durationMinutes) : workout.durationMinutes;
    workout.caloriesBurned = req.body.caloriesBurned !== undefined ? Number(req.body.caloriesBurned) : workout.caloriesBurned;
    workout.intensity = req.body.intensity || workout.intensity;
    workout.moodBefore = req.body.moodBefore !== undefined ? Number(req.body.moodBefore) : workout.moodBefore;
    workout.moodAfter = req.body.moodAfter !== undefined ? Number(req.body.moodAfter) : workout.moodAfter;
    workout.notes = req.body.notes !== undefined ? req.body.notes : workout.notes;
    workout.imageUrl = req.body.imageUrl !== undefined ? req.body.imageUrl : workout.imageUrl;

    const updatedWorkout = await workout.save();

    res.json({
      success: true,
      data: updatedWorkout
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a workout entry
 * @route   DELETE /api/workouts/:id
 * @access  Private
 */
export const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout log not found' });
    }

    res.json({
      success: true,
      message: 'Workout log deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get aggregated workout statistics (totals & category breakdown)
 * @route   GET /api/workouts/stats/summary
 * @access  Private
 */
export const getWorkoutStats = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user._id });

    const totalWorkouts = workouts.length;
    const totalMinutes = workouts.reduce((sum, item) => sum + item.durationMinutes, 0);
    const totalCalories = workouts.reduce((sum, item) => sum + item.caloriesBurned, 0);

    // Distribution by activity type
    const distribution = {};
    workouts.forEach((w) => {
      distribution[w.type] = (distribution[w.type] || 0) + 1;
    });

    res.json({
      success: true,
      data: {
        totalWorkouts,
        totalMinutes,
        totalCalories,
        distribution
      }
    });
  } catch (error) {
    next(error);
  }
};

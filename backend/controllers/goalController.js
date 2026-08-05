import Goal from '../models/Goal.js';

/**
 * @desc    Get user goals (with optional category filter)
 * @route   GET /api/goals
 * @access  Private
 */
export const getGoals = async (req, res, next) => {
  try {
    const { category, status } = req.query;
    const query = { user: req.user._id };

    if (category && category !== 'All') {
      query.category = category;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    const goals = await Goal.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: goals.length,
      data: goals
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new wellness goal
 * @route   POST /api/goals
 * @access  Private
 */
export const createGoal = async (req, res, next) => {
  try {
    const { title, category, targetValue, currentValue, unit, deadline } = req.body;

    if (!title || !targetValue) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a goal title and target value'
      });
    }

    const goal = await Goal.create({
      user: req.user._id,
      title: title.trim(),
      category: category || 'Fitness',
      targetValue: Number(targetValue),
      currentValue: Number(currentValue) || 0,
      unit: unit || 'units',
      deadline: deadline ? new Date(deadline) : null
    });

    res.status(201).json({
      success: true,
      message: 'Goal created successfully!',
      data: goal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update progress toward target value
 * @route   PUT /api/goals/:id/progress
 * @access  Private
 */
export const updateGoalProgress = async (req, res, next) => {
  try {
    let goal = await Goal.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    const { currentValue, delta } = req.body;

    if (delta !== undefined) {
      goal.currentValue = Math.max(0, goal.currentValue + Number(delta));
    } else if (currentValue !== undefined) {
      goal.currentValue = Math.max(0, Number(currentValue));
    }

    if (goal.currentValue >= goal.targetValue) {
      goal.status = 'Achieved';
    } else if (goal.status === 'Achieved' && goal.currentValue < goal.targetValue) {
      goal.status = 'In Progress';
    }

    const updatedGoal = await goal.save();

    res.json({
      success: true,
      isAchieved: updatedGoal.status === 'Achieved',
      data: updatedGoal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update goal details
 * @route   PUT /api/goals/:id
 * @access  Private
 */
export const updateGoal = async (req, res, next) => {
  try {
    let goal = await Goal.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    goal.title = req.body.title ? req.body.title.trim() : goal.title;
    goal.category = req.body.category || goal.category;
    goal.targetValue = req.body.targetValue !== undefined ? Number(req.body.targetValue) : goal.targetValue;
    goal.unit = req.body.unit || goal.unit;
    goal.status = req.body.status || goal.status;

    if (req.body.deadline) {
      goal.deadline = new Date(req.body.deadline);
    }

    const updatedGoal = await goal.save();

    res.json({
      success: true,
      data: updatedGoal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete goal
 * @route   DELETE /api/goals/:id
 * @access  Private
 */
export const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    res.json({
      success: true,
      message: 'Goal deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get aggregated goal statistics
 * @route   GET /api/goals/stats/summary
 * @access  Private
 */
export const getGoalStats = async (req, res, next) => {
  try {
    const goals = await Goal.find({ user: req.user._id });

    const totalGoals = goals.length;
    const achievedCount = goals.filter((g) => g.status === 'Achieved').length;
    const inProgressCount = goals.filter((g) => g.status === 'In Progress').length;

    let overallProgressPct = 0;
    if (totalGoals > 0) {
      const sumPct = goals.reduce((sum, g) => {
        const pct = Math.min((g.currentValue / g.targetValue) * 100, 100);
        return sum + pct;
      }, 0);
      overallProgressPct = Math.round(sumPct / totalGoals);
    }

    res.json({
      success: true,
      data: {
        totalGoals,
        achievedCount,
        inProgressCount,
        overallProgressPct
      }
    });
  } catch (error) {
    next(error);
  }
};

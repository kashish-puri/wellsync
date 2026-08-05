import AICoachMessage from '../models/AICoachMessage.js';
import DailyLog from '../models/DailyLog.js';
import Goal from '../models/Goal.js';
import { generateDailyInsight, generateAICoachChat } from '../services/geminiService.js';

// Helper to assemble full user daily context
const getTodayUserContext = async (userId) => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  const todayStr = `${d.getFullYear()}-${month}-${day}`;

  let todayLog = await DailyLog.findOne({ user: userId, date: todayStr });
  if (!todayLog) {
    todayLog = {
      wellnessScore: 50,
      waterIntake: 0,
      waterGoal: 2500,
      sleepHours: 7,
      sleepQuality: 'Good',
      workoutMinutes: 0,
      caloriesBurned: 0,
      moodScore: 7,
      habitsCompleted: 0,
      habitsTotal: 3
    };
  }

  const activeGoalsCount = await Goal.countDocuments({ user: userId, status: 'In Progress' });

  return {
    wellnessScore: todayLog.wellnessScore || 50,
    waterIntake: todayLog.waterIntake || 0,
    waterGoal: todayLog.waterGoal || 2500,
    sleepHours: todayLog.sleepHours || 7,
    sleepQuality: todayLog.sleepQuality || 'Good',
    workoutMinutes: todayLog.workoutMinutes || 0,
    caloriesBurned: todayLog.caloriesBurned || 0,
    moodScore: todayLog.moodScore || 7,
    habitsCompleted: todayLog.habitsCompleted || 0,
    habitsTotal: todayLog.habitsTotal || 3,
    activeGoalsCount
  };
};

/**
 * @desc    Get synthesized daily AI insight
 * @route   GET /api/ai/daily-insight
 * @access  Private
 */
export const getAIDailyInsight = async (req, res, next) => {
  try {
    const userContext = await getTodayUserContext(req.user._id);
    const insightText = await generateDailyInsight(userContext);

    res.json({
      success: true,
      insight: insightText,
      metricsSummary: userContext
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get AI Coach chat history
 * @route   GET /api/ai/chat
 * @access  Private
 */
export const getAIChatHistory = async (req, res, next) => {
  try {
    const messages = await AICoachMessage.find({ user: req.user._id }).sort({ createdAt: 1 });

    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Send user message & receive AI Coach response via Gemini
 * @route   POST /api/ai/chat
 * @access  Private
 */
export const sendAIChatMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message'
      });
    }

    // 1. Save User Message
    const userMsg = await AICoachMessage.create({
      user: req.user._id,
      sender: 'user',
      message: message.trim()
    });

    // 2. Fetch User Context & Recent Chat History
    const userContext = await getTodayUserContext(req.user._id);
    const recentHistory = await AICoachMessage.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(6);

    // 3. Generate AI Response
    const aiResponseText = await generateAICoachChat(
      message.trim(),
      userContext,
      recentHistory.reverse()
    );

    // 4. Save AI Response Message
    const aiMsg = await AICoachMessage.create({
      user: req.user._id,
      sender: 'ai',
      message: aiResponseText,
      suggestedActions: [
        'How can I improve my sleep quality?',
        'Recommend a 20-min workout',
        'Tips for stress management'
      ]
    });

    res.status(201).json({
      success: true,
      userMessage: userMsg,
      aiResponse: aiMsg
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Clear AI chat history
 * @route   DELETE /api/ai/chat
 * @access  Private
 */
export const clearAIChatHistory = async (req, res, next) => {
  try {
    await AICoachMessage.deleteMany({ user: req.user._id });

    res.json({
      success: true,
      message: 'Chat history cleared successfully'
    });
  } catch (error) {
    next(error);
  }
};

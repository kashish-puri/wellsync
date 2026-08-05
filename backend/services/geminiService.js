import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `
You are WellSync AI Coach, a supportive, empathetic, and knowledgeable holistic wellness companion.
Your goal is to help users maintain balanced physical and mental health across hydration, sleep, exercise, mood, habits, and personal goals.

IMPORTANT SAFETY & NON-MEDICAL DIRECTIVE:
1. WellSync is NOT a medical application. You must NEVER diagnose, treat, or predict any medical disease, illness, or clinical mental health disorder.
2. Provide practical, evidence-based lifestyle tips (e.g. hydration habits, sleep hygiene, gentle movement, stress management, journaling prompts).
3. If a user mentions severe clinical distress or medical emergencies, advise them to consult a qualified physician or healthcare professional.
4. Keep tone warm, encouraging, concise, and structured.
`;

/**
 * Generate AI Daily Summary Insight using Gemini or fallback synthesis
 */
export const generateDailyInsight = async (userContext) => {
  const apiKey = process.env.GEMINI_API_KEY;

  const promptText = `
Given today's user wellness metrics:
- Overall Wellness Score: ${userContext.wellnessScore}/100
- Water Intake: ${userContext.waterIntake} mL / Goal: ${userContext.waterGoal} mL
- Sleep Duration: ${userContext.sleepHours} hrs (Quality: ${userContext.sleepQuality})
- Workout Minutes Today: ${userContext.workoutMinutes} mins (${userContext.caloriesBurned} kcal burned)
- Mood Rating Today: ${userContext.moodScore}/10
- Habits Completed Today: ${userContext.habitsCompleted}/${userContext.habitsTotal}
- Active Goals: ${userContext.activeGoalsCount}

Please generate a 3-bullet personalized wellness daily summary report and a short motivational encouragement.
`;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const result = await model.generateContent([
        { text: SYSTEM_PROMPT },
        { text: promptText }
      ]);

      const responseText = result.response.text();
      return responseText;
    } catch (err) {
      console.warn('Gemini API call error (falling back to rule-based insight):', err.message);
    }
  }

  // Fallback Rule-Based Synthesis
  const bullets = [];
  if (userContext.waterIntake < userContext.waterGoal) {
    bullets.push(`💧 You're at ${userContext.waterIntake}mL of water. Drink 2 more glasses to hit your ${userContext.waterGoal}mL goal.`);
  } else {
    bullets.push(`💧 Great job reaching your daily hydration goal of ${userContext.waterGoal}mL!`);
  }

  if (userContext.sleepHours < 7) {
    bullets.push(`😴 You logged ${userContext.sleepHours} hrs of rest. Consider a 15-minute wind-down routine before bed tonight.`);
  } else {
    bullets.push(`😴 Excellent sleep recovery with ${userContext.sleepHours} hrs of rest.`);
  }

  if (userContext.workoutMinutes > 0) {
    bullets.push(`🏋️ Great effort completing ${userContext.workoutMinutes} mins of movement today!`);
  } else {
    bullets.push(`🏃 Light movement or a short 10-minute walk will boost your energy and mood score.`);
  }

  return `### 🌟 Your Daily AI Wellness Insight\n\n${bullets.map(b => `- ${b}`).join('\n')}\n\n*Keep building your daily consistency! WellSync AI Coach is here to support your journey.*`;
};

/**
 * Generate AI Coach Chat Response using Gemini or fallback
 */
export const generateAICoachChat = async (userMessage, userContext, chatHistory = []) => {
  const apiKey = process.env.GEMINI_API_KEY;

  const contextText = `
User Context Today:
- Wellness Score: ${userContext.wellnessScore}/100
- Water: ${userContext.waterIntake}/${userContext.waterGoal} mL
- Sleep: ${userContext.sleepHours} hrs (${userContext.sleepQuality})
- Workouts: ${userContext.workoutMinutes} mins
- Mood: ${userContext.moodScore}/10
- Habits: ${userContext.habitsCompleted}/${userContext.habitsTotal} completed

User Question: "${userMessage}"
`;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const conversation = chatHistory.map((m) => `${m.sender === 'user' ? 'User' : 'Coach'}: ${m.message}`).join('\n');

      const result = await model.generateContent([
        { text: SYSTEM_PROMPT },
        { text: `Conversation History:\n${conversation}\n\n${contextText}` }
      ]);

      return result.response.text();
    } catch (err) {
      console.warn('Gemini Chat API call error (falling back to rule-based coach):', err.message);
    }
  }

  // Smart Rule-Based Response Fallback
  const queryLower = userMessage.toLowerCase();

  if (queryLower.includes('sleep') || queryLower.includes('tired') || queryLower.includes('rest')) {
    return `To improve your sleep quality (${userContext.sleepHours || 7} hrs logged today):\n\n1. Aim for a consistent sleep-wake schedule.\n2. Dim bright screens 30 minutes before bed.\n3. Keep room temperature cool and dark.`;
  }

  if (queryLower.includes('workout') || queryLower.includes('exercise') || queryLower.includes('fitness')) {
    return `For physical wellness today (${userContext.workoutMinutes || 0} mins logged so far):\n\n1. A 20-minute brisk walk or light stretching works wonders.\n2. Stay hydrated with water before and after exercise.\n3. Listen to your body and prioritize recovery when needed.`;
  }

  if (queryLower.includes('water') || queryLower.includes('hydration') || queryLower.includes('drink')) {
    return `Hydration Status: You've logged ${userContext.waterIntake} mL out of your ${userContext.waterGoal} mL daily target!\n\nTip: Keep a water bottle at your desk to sip continuously throughout the day.`;
  }

  if (queryLower.includes('stress') || queryLower.includes('mood') || queryLower.includes('anxiety')) {
    return `Your mood rating is currently ${userContext.moodScore}/10. Try taking 5 slow, deep abdominal breaths (box breathing: 4s in, 4s hold, 4s out, 4s hold) or writing thoughts in your Daily Journal.`;
  }

  return `Thanks for asking! Based on your current wellness score of ${userContext.wellnessScore}/100, focusing on balanced hydration (${userContext.waterIntake}/${userContext.waterGoal}mL) and consistent sleep will give you the highest energy boost today. Let me know if you'd like specific tips on fitness, mood, or sleep hygiene!`;
};

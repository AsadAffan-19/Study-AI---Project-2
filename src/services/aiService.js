/**
 * @file aiService.js
 * @description Service for interacting with Google Gemini API.
 */

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(prompt) {
  console.log(`Calling Gemini API with prompt: ${prompt.substring(0, 50)}...`);
  
  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to fetch from AI');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('AI Service Error:', error);
    throw error;
  }
}

export async function generateSummary(topic) {
  const prompt = `Give a concise study summary for the topic: ${topic}. Keep it under 200 words. Use bullet points.`;
  return await callGemini(prompt);
}

export async function generateQuestions(topic) {
  const prompt = `Generate 5 practice questions for the topic: ${topic}. Number them 1-5. Include one-line answers.`;
  return await callGemini(prompt);
}

export async function generateFlashcards(topic) {
  const prompt = `Create 5 flashcards for the topic: ${topic}. Format: Q: [question] A: [answer]. One per line.`;
  return await callGemini(prompt);
}

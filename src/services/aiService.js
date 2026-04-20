/**
 * @file aiService.js
 * @description Service for interacting with Groq AI API.
 */

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

async function callGroq(prompt) {
  console.log(`Calling Groq API with prompt: ${prompt.substring(0, 50)}...`);
  
  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile"
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Failed to fetch from AI");
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
}

export async function generateSummary(topic) {
  const prompt = `Give a concise study summary for the topic: ${topic}. Keep it under 200 words. Use bullet points.`;
  return await callGroq(prompt);
}

export async function generateQuestions(topic) {
  const prompt = `Generate 5 practice questions for the topic: ${topic}. Number them 1-5. Include one-line answers.`;
  return await callGroq(prompt);
}

export async function generateFlashcards(topic) {
  const prompt = `Create 5 flashcards for the topic: ${topic}. Format: Q: [question] A: [answer]. One per line.`;
  return await callGroq(prompt);
}

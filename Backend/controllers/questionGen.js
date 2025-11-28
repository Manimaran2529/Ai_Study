// backend/controllers/questionGenerator.js
import OpenAI from "openai";
import { db } from "../firebase.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateQuestions(text, fileName) {
  try {
    console.log("🧠 Generating questions from:", fileName);

    const prompt = `
You are a teacher. Generate 10 short  questions (with answers)
based on this study material:\n\n${text}\n\n
Format the output as:
{
  "shortQuestions": [{"question": "...", "answer": "..."}]
}`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const rawOutput = response.choices[0].message.content.trim();
    const questions = JSON.parse(rawOutput);

    // Save to Firestore
    await db.collection("questions").add({
      fileName,
      ...questions,
      createdAt: new Date(),
    });

    console.log("✅ Questions saved successfully!");
    return questions;
  } catch (err) {
    console.error("❌ Error generating questions:", err);
    throw new Error("Failed to generate questions from PDF.");
  }
}

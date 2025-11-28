import express from "express";
import { db } from "../firebase.js";

const router = express.Router();

// Check answers
router.post("/", async (req, res) => {
  try {
    const { answers } = req.body; // [{ questionId, answer }]
    const results = [];

    for (const item of answers) {
      const doc = await db.collection("questions").doc(item.questionId).get();
      if (!doc.exists) continue;

      const data = doc.data();
      const allQuestions = [
        ...(data.shortQuestions || []),
        ...(data.longQuestions || []),
      ];

      const matchedQuestion = allQuestions.find(q => q.question === item.questionText);

      if (matchedQuestion) {
        results.push({
          question: item.questionText,
          correctAnswer: matchedQuestion.answer,
          userAnswer: item.answer,
          isCorrect: item.answer.trim().toLowerCase() === matchedQuestion.answer.trim().toLowerCase()
        });
      }
    }

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to check answers" });
  }
});

export default router;

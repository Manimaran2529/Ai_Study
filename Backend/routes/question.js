// backend/routes/question.js
import express from "express";
import { db } from "../firebase.js";

const router = express.Router();

// ✅ Fetch all questions
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("questions").orderBy("createdAt", "desc").get();
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    res.json(data);
  } catch (err) {
    console.error("❌ Fetch error:", err);
    res.status(500).json({ error: "Failed to fetch questions." });
  }
});

export default router;

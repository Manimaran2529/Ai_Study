// backend/routes/upload.js
import express from "express";
import multer from "multer";
import fs from "fs";
import { extractTextFromPDF } from "../controllers/pdfParser.js";
import { generateQuestions } from "../controllers/questionGen.js"; // your correct file

const router = express.Router();

// ✅ Setup Multer for file uploads
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Upload route
router.post("/", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = req.file.path;

    // ✅ Extract text from the uploaded PDF
    const text = await extractTextFromPDF(filePath);

    if (!text || text.trim().length < 20) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: "No readable text found in PDF" });
    }

    // ✅ Generate questions
    const generated = await generateQuestions(text, req.file.originalname);

    // ✅ Flatten short & long questions into one array for frontend
    const questions = [
      ...(generated.shortQuestions || []),
      ...(generated.longQuestions || []),
    ];

    fs.unlinkSync(filePath); // optional: delete after parsing

    res.json({
      message: "✅ PDF processed successfully",
      questions,
    });
  } catch (err) {
    console.error("❌ Upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;

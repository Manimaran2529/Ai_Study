import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import uploadRoutes from "./routes/upload.js";
import questionRoutes from "./routes/question.js";
import answerRoutes from "./routes/answer.js";
import { db } from "./firebase.js";

dotenv.config();
const app = express();

// CORS - only once
app.use(cors({
  origin: "http://localhost:5173", // React frontend
  credentials: true
}));

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// API routes
app.use("/api/upload", uploadRoutes);
app.use("/api/question", questionRoutes);
app.use("/api/answer", answerRoutes);

app.get("/", (req, res) => res.send("✅ Backend running successfully!"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

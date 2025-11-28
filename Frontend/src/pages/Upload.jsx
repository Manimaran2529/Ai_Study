import { useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState([]);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
    setQuestions([]);
    setAnswers([]);
    setResults([]);
  };

  // Upload PDF and get questions
  const handleUpload = async () => {
    if (!file) {
      setMessage("❌ Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file); // must match backend upload.single("pdf")

    try {
      setLoading(true);
      setMessage("");
      setQuestions([]);
      setAnswers([]);
      setResults([]);

      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setLoading(false);
      setMessage(res.data.message || "✅ PDF processed successfully!");

      if (res.data.questions) {
        setQuestions(res.data.questions);
        setAnswers(Array(res.data.questions.length).fill(""));
      }
    } catch (error) {
      console.error("Upload error:", error.response?.data || error.message);
      setLoading(false);
      setMessage("❌ Upload failed. Check console for details.");
    }
  };

  // Handle typing answers
  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  // Check answers with partial grading
  const handleCheckAnswers = () => {
    const checkResults = questions.map((q, i) => {
      const correct = q.answer || "";
      const user = answers[i] || "";

      const correctWords = correct.toLowerCase().split(/\s+/).filter(Boolean);
      const userWords = user.toLowerCase().split(/\s+/).filter(Boolean);

      const matchedWords = userWords.filter((word) => correctWords.includes(word));
      const score = (matchedWords.length / correctWords.length) * 100;

      return {
        question: q.question,
        userAnswer: answers[i],
        correctAnswer: correct,
        isCorrect: score >= 50, // ≥50% words match is correct
        score: Math.round(score),
      };
    });

    setResults(checkResults);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Upload Your PDF</h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        style={{ margin: "1rem 0", padding: "0.6rem 1rem", borderRadius: "8px", border: "1px solid #ddd", width: "100%" }}
      />

      {file && <p>📄 Selected file: <strong>{file.name}</strong></p>}

      <button
        onClick={handleUpload}
        style={{ padding: "0.7rem 1.5rem", borderRadius: "8px", border: "none", backgroundColor: "#4f46e5", color: "white", cursor: "pointer", marginTop: "1rem" }}
      >
        Upload
      </button>

      {loading && <Loader />}

      {message && <p style={{ marginTop: "1rem", fontWeight: "bold" }}>{message}</p>}

      {/* Display questions */}
      {questions.length > 0 && (
        <div style={{ marginTop: "2rem", textAlign: "left" }}>
          <h3>Answer the questions:</h3>
          {questions.map((q, index) => (
            <div key={index} style={{ marginBottom: "1.5rem" }}>
              <p>{index + 1}. {q.question}</p>
              <textarea
                rows={3}
                value={answers[index]}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Type your answer here..."
                style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ccc" }}
              />
            </div>
          ))}

          <button
            onClick={handleCheckAnswers}
            style={{ padding: "0.7rem 1.5rem", borderRadius: "6px", backgroundColor: "#16a34a", color: "#fff", cursor: "pointer" }}
          >
            Check Answers
          </button>
        </div>
      )}

      {/* Show results */}
      {results.length > 0 && (
        <div style={{ marginTop: "2rem", textAlign: "left" }}>
          <h3>Results:</h3>
          {results.map((r, i) => (
            <div key={i} style={{ marginBottom: "1rem" }}>
              <p><strong>Q{i + 1}:</strong> {r.question}</p>
              <p>Your answer: {r.userAnswer || "No answer"}</p>
              <p style={{ color: r.isCorrect ? "green" : "red" }}>
                {r.isCorrect
                  ? `✅ Correct! (${r.score}% match)`
                  : `❌ Wrong! Correct answer: ${r.correctAnswer} (${r.score}% match)`}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Upload;

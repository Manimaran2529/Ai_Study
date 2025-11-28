import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Question = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const savedQuestions = localStorage.getItem("questions");
    if (savedQuestions) {
      const parsed = JSON.parse(savedQuestions);
      setQuestions(parsed);
      setAnswers(Array(parsed.length).fill(""));
    } else {
      navigate("/"); // No questions, redirect to upload
    }
  }, []);

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    // Save user answers and go to result page
    localStorage.setItem("userAnswers", JSON.stringify(answers));
    navigate("/result");
  };

  if (!questions.length) return <p>Loading questions...</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto" }}>
      <h2>Answer the Questions</h2>
      {questions.map((q, i) => (
        <div key={i} style={{ marginBottom: "1.5rem" }}>
          <p>{i + 1}. {q.question}</p>
          <textarea
            rows={3}
            value={answers[i]}
            onChange={(e) => handleAnswerChange(i, e.target.value)}
            placeholder="Type your answer here..."
            style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{ padding: "0.7rem 1.5rem", borderRadius: "6px", backgroundColor: "#4f46e5", color: "#fff", cursor: "pointer" }}
      >
        Submit Answers
      </button>
    </div>
  );
};

export default Question;

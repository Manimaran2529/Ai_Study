import { useEffect, useState } from "react";

const Result = () => {
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);

  useEffect(() => {
    const savedQuestions = JSON.parse(localStorage.getItem("questions") || "[]");
    const answers = JSON.parse(localStorage.getItem("userAnswers") || "[]");
    setQuestions(savedQuestions);
    setUserAnswers(answers);
  }, []);

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto" }}>
      <h2>Your Results</h2>
      {questions.map((q, i) => (
        <div key={i} style={{ marginBottom: "1.5rem" }}>
          <p><strong>Q{i + 1}:</strong> {q.question}</p>
          <p><strong>Your answer:</strong> {userAnswers[i] || "Not answered"}</p>
          <p><strong>Correct answer:</strong> {q.answer || "Answer not available"}</p>
        </div>
      ))}
    </div>
  );
};

export default Result;

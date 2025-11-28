import fetch from "node-fetch";

export async function gradeAnswers(questions, userAnswers) {
  if (!questions || questions.length === 0) return [];

  const prompt = `
You are a strict but fair grader.
For each question, give a JSON array like:
[
  {"id": "q1", "score": 80, "feedback": "Good answer"},
  {"id": "q2", "score": 60, "feedback": "Too short"}
]
Now grade:
${questions.map(q => `
Q(${q.id}): ${q.text}
Correct: ${q.correct || "N/A"}
Student: ${userAnswers[q.id] || ""}
`).join("\n")}
`;

  const response = await fetch("https://api-inference.huggingface.co/models/mistralai/Mixtral-8x7B-Instruct", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  const result = await response.json();
  const text = result[0]?.generated_text || "";

  try {
    return JSON.parse(text);
  } catch (err) {
    console.error("❌ JSON parse failed:", err);
    return questions.map(q => ({ id: q.id, score: 0, feedback: "Could not parse grading output" }));
  }
}

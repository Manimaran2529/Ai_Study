import React from "react";

function QuestionCard({ question, index, onAnswerChange }) {
  const handleChange = (e) => {
    onAnswerChange(index, e.target.value);
  };

  return (
    <div className="p-6 rounded-xl bg-gray-800 shadow-lg text-white">
      <p className="font-semibold mb-4 text-lg">
        {index + 1}. {question.text} ({question.marks} marks)
      </p>

      {question.type === "mcq" && question.options ? (
        <div className="flex flex-col space-y-2">
          {question.options.map((option, i) => (
            <label key={i} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`question-${index}`}
                value={option}
                onChange={handleChange}
                className="accent-cyan-500"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      ) : (
        <textarea
          placeholder="Type your answer here..."
          onChange={handleChange}
          className="w-full mt-2 p-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-500 outline-none resize-none"
          rows={4}
        />
      )}
    </div>
  );
}

export default QuestionCard;
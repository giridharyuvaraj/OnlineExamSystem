import React from "react";

function QuestionCard({ question, selectedAnswer, onSelect }) {
  return (
    <div className="question">
  <h3>{question.question}</h3>

  {question.options.map((option, index) => (
    <div key={index} className="option">
      <input
        type="radio"
        checked={selectedAnswer === option}
        onChange={() => onSelect(question.id, option)}
      />
      {option}
    </div>
  ))}
</div>
  );
}

export default QuestionCard;
import React from "react";
import { questions } from "../data/questions";

function ResultPage({ name, score, correct }) {
  const totalMarks = questions.length * 5;
  const accuracy = ((correct / questions.length) * 100).toFixed(0);

  let performance = "Average";
  if (accuracy >= 80) performance = "Excellent";
  else if (accuracy >= 60) performance = "Good";
  else if (accuracy >= 40) performance = "Needs Improvement";

  return (
    <div className="container result-container">
      <h2>Exam Result</h2>

      {/* Circular Score */}
      <div className="score-circle">
        <div className="score-inner">
          <span>{accuracy}%</span>
          <p>Accuracy</p>
        </div>
      </div>

      {/* Details */}
      <div className="result-details">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Total Score:</strong> {score} / {totalMarks}</p>
        <p><strong>Correct Answers:</strong> {correct}</p>
        <p><strong>Performance:</strong> {performance}</p>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${accuracy}%` }}
        ></div>
      </div>

    </div>
  );
}

export default ResultPage;
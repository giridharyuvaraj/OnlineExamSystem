
import React, { useState, useEffect, useCallback } from "react";
import { questions } from "../data/questions";
import { shuffleArray } from "../utils/shuffle";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";

function ExamPage({ name, finishExam }) {

  const [shuffledQuestions] = useState(shuffleArray(questions));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300);
  const [tabWarnings, setTabWarnings] = useState(0);

  // Tab Switching Detection
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        alert("Tab switching detected!");
        setTabWarnings(prev => prev + 1);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Submit function
  const handleSubmit = useCallback(() => {
    let score = 0;
    let correct = 0;

    shuffledQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score += q.marks;
        correct++;
      } else if (answers[q.id]) {
        score -= q.negativeMarks;
      }
    });

    finishExam(score, correct);
  }, [answers, shuffledQuestions, finishExam]);

  // Auto submit if 3 violations
  useEffect(() => {
    if (tabWarnings >= 3) {
      alert("Exam auto-submitted due to cheating!");
      handleSubmit();
    }
  }, [tabWarnings, handleSubmit]);

  const handleSelect = (id, option) => {
    setAnswers({ ...answers, [id]: option });
  };

  return (
    <div className="container">
      <h2>Candidate: {name}</h2>

      <div className="timer">
        <Timer
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
          autoSubmit={handleSubmit}
        />
      </div>

      <div className="question">
        <QuestionCard
          question={shuffledQuestions[current]}
          selectedAnswer={answers[shuffledQuestions[current].id]}
          onSelect={handleSelect}
        />
      </div>

      <button
        disabled={current === 0}
        onClick={() => setCurrent(current - 1)}
      >
        Previous
      </button>

      <button
        disabled={current === shuffledQuestions.length - 1}
        onClick={() => setCurrent(current + 1)}
      >
        Next
      </button>

      <br /><br />

      <button onClick={handleSubmit}>Submit Exam</button>
    </div>
  );
}

export default ExamPage;

import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ExamPage from "./components/ExamPage";
import ResultPage from "./components/ResultPage";
import "./styles.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (storedUser) {
      setUser(storedUser);
      setPage("exam");
    }
  }, []);

  const loginSuccess = (loggedUser) => {
    setUser(loggedUser);
    setPage("exam");
  };

  const logout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    setPage("login");
  };

  const finishExam = (finalScore, correctAnswers) => {
    setScore(finalScore);
    setCorrect(correctAnswers);
    setPage("result");
  };

  return (
    <div>
      {page === "login" && (
        <Login
          loginSuccess={loginSuccess}
          goToSignup={() => setPage("signup")}
        />
      )}

      {page === "signup" && (
        <Signup goToLogin={() => setPage("login")} />
      )}

      {page === "exam" && user && (
        <ExamPage
          name={user.name}
          finishExam={finishExam}
        />
      )}

      {page === "result" && (
        <ResultPage
          name={user.name}
          score={score}
          correct={correct}
        />
      )}

      {user && (
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default App;
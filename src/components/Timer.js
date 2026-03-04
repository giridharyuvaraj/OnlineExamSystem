import React, { useEffect } from "react";

function Timer({ timeLeft, setTimeLeft, autoSubmit }) {

  useEffect(() => {
    if (timeLeft === 0) {
      autoSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, autoSubmit, setTimeLeft]);

  return <h3 style={{ color: "red" }}>Time Left: {timeLeft}s</h3>;
}

export default Timer;

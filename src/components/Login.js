import React, { useState } from "react";

function Login({ loginSuccess, goToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) =>
        user.email === email && user.password === password
    );

    if (!validUser) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem(
      "loggedUser",
      JSON.stringify(validUser)
    );

    loginSuccess(validUser);
  };

  return (
    <div className="container">
  <h2>Login</h2>

  <div className="form-group">
    <input
      type="text"
      placeholder="Email"
      onChange={(e) => setEmail(e.target.value)}
    />
  </div>

  <div className="form-group">
    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />
  </div>

  <div className="btn-center">
    <button onClick={handleLogin}>Login</button>
  </div>

  <p style={{ marginTop: "15px", fontSize: "14px" }}>
  Don't have account?{" "}
  <span
    onClick={goToSignup}
    style={{
      color: "#2563eb",
      cursor: "pointer",
      fontWeight: "500",
      transition: "0.2s ease"
    }}
    onMouseOver={(e) => {
      e.target.style.color = "#38bdf8"; 
    }}
    onMouseOut={(e) => {
      e.target.style.color = "#2563eb";
      e.target.style.textShadow = "none";
    }}
  >
    Signup
  </span>
</p>
</div>
  );
}

export default Login;
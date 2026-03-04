import React, { useState } from "react";

function Signup({ goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = existingUsers.find(
      (user) => user.email === email
    );

    if (userExists) {
      alert("User already exists!");
      return;
    }

    const newUser = { name, email, password };

    localStorage.setItem(
      "users",
      JSON.stringify([...existingUsers, newUser])
    );

    alert("Signup successful!");
    goToLogin();
  };

  return (
    <div className="container">
  <h2>Signup</h2>

  <div className="form-group">
    <input
      type="text"
      placeholder="Name"
      onChange={(e) => setName(e.target.value)}
    />
  </div>

  <div className="form-group">
    <input
      type="email"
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
    <button onClick={handleSignup}>Signup</button>
  </div>

 <p style={{ marginTop: "15px", fontSize: "14px" }}>
  Already have account?{" "}
  <span
    onClick={goToLogin}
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
    Login
  </span>
</p>
</div>
  );
}

export default Signup;
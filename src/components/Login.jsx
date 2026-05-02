import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();   // ✅ navigation hook

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
    } else {
      setError("");
      alert("Login Successful ✅");

      // ✅ Redirect to Home Page
      navigate("/");    // or navigate("/home") if your route is /home
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Faster Bike Taxi</h2>
        <p className="subtitle">Driver Login</p>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <p className="register-text">
          Don’t have an account? <span onClick={() => navigate("/apply")}>Apply Now</span>
        </p>
      </form>
    </div>
  );
}

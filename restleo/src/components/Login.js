import React, { useState } from "react";
import "./components.css";

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (username !== "xyz") {
      // Call backend API for login
      try {
        const response = await fetch("http://192.168.0.151:5000/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
          onLoginSuccess("user"); // Login successful
        } else {
          setError(data.message || "Invalid credentials");
        }
      } catch (err) {
        console.error("Login error:", err);
        setError("Login failed. Please try again.");
      }
    } else if (username === "xyz" && password === "123") {
      onLoginSuccess("admin"); // Keep original admin check
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

export default Login;

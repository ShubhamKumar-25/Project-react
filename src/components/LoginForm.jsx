

import React, { useState } from "react";

function LoginForm() {
  // username aur password ke liye state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  // form submit handler
  const handleSubmit = (e) => {
    e.preventDefault(); // page reload rokta hai
    setSubmittedData({ username, password });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🔐 Simple Login Form</h1>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div style={{ margin: "10px" }}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div style={{ margin: "10px" }}>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {/* Show entered data */}
      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h2>Entered Data:</h2>
          <p>Username: {submittedData.username}</p>
          <p>Password: {submittedData.password}</p>
        </div>
      )}
    </div>
  );
}

export default LoginForm;

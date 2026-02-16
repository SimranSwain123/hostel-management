import React, { useState } from "react";
import "./styles/form.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSignup = () => {
    fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password,
        role
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Signup successful");
          setName("");
          setEmail("");
          setPassword("");
        } else {
          alert("Signup failed");
        }
      })
      .catch(() => {
        alert("Server not connected");
      });
  };

  return (
    <div className="form-container">
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <br /><br />

      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="warden">Warden</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button onClick={handleSignup}>Register</button>
    </div>
  );
}

export default Signup;

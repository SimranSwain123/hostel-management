import React, { useState } from "react";
import "./styles/form.css";

function Signup({ setPage }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSignup = () => {
    fetch("/api/signup", {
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
          alert("Signup successful! Please sign in.");
          setName("");
          setEmail("");
          setPassword("");
          setPage("login");
        } else {
          alert(data.message || "Signup failed. Please try again.");
        }

      })
      .catch(() => {
        alert("Server not connected");
      });
  };

  return (
    <div className="dashboard" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div className="dashboard-panel glass-panel" style={{ width: "100%", maxWidth: "500px", padding: "40px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Signup</h2>

        <div className="form-container">
          <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={(e) => { e.preventDefault(); handleSignup(); }}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Secure Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="warden">Warden</option>
                <option value="admin">Admin</option>
                <option value="visitor">Visitor</option>
                <option value="others">Others</option>
              </select>
            </div>

            <button type="submit" className="form-submit" style={{ marginTop: "20px" }}>Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;

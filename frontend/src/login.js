import React, { useState } from "react";
import "./styles/form.css";

function Login({ setPage, setUserName }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Login successful");
          
          localStorage.setItem("userId", data.user.id);
          localStorage.setItem("userName", data.user.name);
          localStorage.setItem("userRole", data.user.role);
          localStorage.setItem("userEmail", data.user.email);
          if (setUserName) setUserName(data.user.name);
          
          // Go to campus homepage — Dashboard accessible via profile dropdown
          setPage("campus");
        } else {
          alert("Invalid email or password");
        }
      })
      .catch(() => {
        alert("Server not connected");
      });
  };

  return (
    <div className="dashboard" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div className="dashboard-panel glass-panel" style={{ width: "100%", maxWidth: "450px", padding: "40px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "2rem" }}>Login</h2>

        <div className="form-container">
          <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={(e) => { e.preventDefault(); login(); }}>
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

            <button type="submit" className="form-submit" style={{ marginTop: "20px" }}>Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

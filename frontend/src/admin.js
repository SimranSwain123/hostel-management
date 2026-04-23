import React from "react";
import "./styles/dashboard.css";
import "./styles/form.css";

export default function Admin({ setPage }) {
  const adminInfo = {
    name: localStorage.getItem("userName") || "Super Admin",
    email: localStorage.getItem("userEmail") || "admin@ihostel.com",
    role: localStorage.getItem("userRole") || "admin"
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <i className="fa-solid fa-user-tie" style={{ fontSize: "2rem", color: "var(--brand-primary)" }}></i>
        <h2>Admin Dashboard</h2>
      </div>

      <div className="dashboard-grid">
        {/* Left Side - Profile & Stats */}
        <div className="dashboard-panel">
          <div className="d-flex align-items-center mb-4 p-3 glass-panel" style={{ borderRadius: "10px", background: "rgba(255,255,255,0.7)" }}>
            <div className="me-3">
              <div style={{ width: "60px", height: "60px", background: "var(--brand-primary)", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "bold" }}>
                {adminInfo.name.charAt(0)}
              </div>
            </div>
            <div>
              <h4 className="mb-0 text-dark">{adminInfo.name}</h4>
              <p className="text-muted mb-0">{adminInfo.email} • <span style={{ textTransform: "capitalize" }}>{adminInfo.role}</span></p>
            </div>
          </div>

          <h3>System Overview</h3>
          <div className="action-grid text-center">
            <div className="action-btn flex-column justify-content-center py-4">
              <i className="fa-solid fa-users" style={{ fontSize: "2rem", marginBottom: "10px" }}></i>
              <span className="fs-4 fw-bold">1,245</span>
              <small>Total Students</small>
            </div>
            <div className="action-btn flex-column justify-content-center py-4">
              <i className="fa-solid fa-bed" style={{ fontSize: "2rem", marginBottom: "10px" }}></i>
              <span className="fs-4 fw-bold">85%</span>
              <small>Occupancy</small>
            </div>
            <div className="action-btn flex-column justify-content-center py-4">
              <i className="fa-solid fa-file-invoice-dollar" style={{ fontSize: "2rem", marginBottom: "10px" }}></i>
              <span className="fs-4 fw-bold">₹1.2M</span>
              <small>Revenue Collected</small>
            </div>
            <div className="action-btn flex-column justify-content-center py-4">
              <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: "2rem", marginBottom: "10px", color: "orange" }}></i>
              <span className="fs-4 fw-bold">14</span>
              <small>Pending Issues</small>
            </div>
          </div>
        </div>

        {/* Right Side - Actions */}
        <div className="dashboard-panel">
          <h3>Administrative Controls</h3>
          <div className="action-grid" style={{ gridTemplateColumns: "1fr" }}>
            <button className="action-btn" onClick={() => setPage("global-notice")}>
              <i className="fa-solid fa-bullhorn"></i> Issue Global Notice
            </button>
            <button className="action-btn" onClick={() => setPage("manage-staff")}>
              <i className="fa-solid fa-users-gear"></i> Manage Wardens & Staff
            </button>
            <button className="action-btn" onClick={() => setPage("export-reports")}>
              <i className="fa-solid fa-file-export"></i> Export Financial Reports
            </button>
            <button className="action-btn" onClick={() => setPage("security-logs")} style={{ color: "#dc3545", borderColor: "rgba(220,53,69,0.2)" }}>
              <i className="fa-solid fa-shield-halved"></i> Security & Access Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

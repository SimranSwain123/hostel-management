import React from "react";
import "./styles/dashboard.css";

export default function Records() {
  const recordsCategories = [
    { name: "Attendance Logs", icon: "fa-clipboard-user", desc: "View daily IN/OUT logs and biometric attendance data.", color: "var(--brand-primary)" },
    { name: "Fee & Payments", icon: "fa-file-invoice-dollar", desc: "Detailed breakdown of hostel fees and mess bills.", color: "var(--brand-accent)" },
    { name: "Maintenance History", icon: "fa-screwdriver-wrench", desc: "Past complaints and resolution reports.", color: "orange" },
    { name: "Disciplinary Records", icon: "fa-gavel", desc: "Notices and formal warnings issued to students.", color: "#dc3545" }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center w-100 mb-5">
        <div className="d-flex align-items-center gap-3">
          <i className="fa-solid fa-folder-open pulse-animation" style={{ fontSize: "2.5rem", color: "var(--brand-primary)" }}></i>
          <h2 className="m-0">Digital Records Archive</h2>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {recordsCategories.map((rec, index) => (
          <div className="dashboard-panel d-flex flex-column" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="d-flex align-items-center gap-3 mb-3">
              <div 
                style={{ width: "50px", height: "50px", borderRadius: "10px", background: `rgba(0,45,114,0.05)`, display: "flex", alignItems: "center", justifyContent: "center", color: rec.color }}
              >
                <i className={`fa-solid ${rec.icon} fs-4`}></i>
              </div>
              <h4 className="m-0 border-0 pb-0">{rec.name}</h4>
            </div>
            <p className="text-muted mb-4" style={{ flexGrow: 1 }}>{rec.desc}</p>
           
          </div>
        ))}
      </div>
    </div>
  );
}

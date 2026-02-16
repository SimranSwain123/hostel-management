import React from "react";
import "./styles/dashboard.css";

export default function Student() {
  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>
      <ul>
        <li>Room Allocation</li>
        <li>Attendance</li>
        <li>Complaints</li>
      </ul>
    </div>
  );
}

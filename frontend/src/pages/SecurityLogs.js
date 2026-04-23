import React from "react";
import "../styles/dashboard.css";

export default function SecurityLogs({ setPage }) {
  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("admin")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0" style={{ color: "#dc3545" }}>Security & Access Logs</h2>
        </div>
      </div>

      <div className="dashboard-panel">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <h3>System wide Event Log</h3>
          <div className="d-flex gap-2">
            <input type="text" className="form-control" placeholder="Search by User ID or Event..." style={{ width: "250px" }} />
            <select className="form-control" style={{ width: "150px" }}>
              <option>All Events</option>
              <option>Failed Logins</option>
              <option>Role Changes</option>
              <option>Financial Exports</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Timestamp</th>
                <th>User / ID</th>
                <th>Role</th>
                <th>Action Attempted</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>14 Apr, 10:45 AM</td>
                <td className="fw-bold">admin_aksharma</td>
                <td>Admin</td>
                <td>Exported Q1 Financials</td>
                <td>192.168.1.45</td>
                <td><span className="badge bg-success">Success</span></td>
              </tr>
              <tr className="table-danger">
                <td>14 Apr, 09:12 AM</td>
                <td className="fw-bold">unknown</td>
                <td>-</td>
                <td>Invalid Password Attempt (x5)</td>
                <td>113.19.45.12</td>
                <td><span className="badge bg-danger pulse-animation">Blocked</span></td>
              </tr>
              <tr>
                <td>13 Apr, 04:30 PM</td>
                <td className="fw-bold">warden_s_devi</td>
                <td>Warden</td>
                <td>Granted Leave to Student ID #4592</td>
                <td>192.168.1.102</td>
                <td><span className="badge bg-success">Success</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

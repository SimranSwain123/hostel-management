import React from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function TenderManagement({ setPage }) {
  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("warden")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Tender Management</h2>
        </div>
        <button className="btn btn-primary fw-bold" style={{ background: "var(--brand-primary)" }}>
          <i className="fa-solid fa-plus me-2"></i> Create New Tender
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Active Tenders</h3>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Tender ID</th>
                  <th>Description</th>
                  <th>Deadline</th>
                  <th>Bids</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-bold">#TND-459</td>
                  <td>Mess Catering Contract 2026-27</td>
                  <td>30 May 2026</td>
                  <td><span className="badge bg-primary">4 Bids</span></td>
                  <td><button className="btn btn-sm btn-outline-dark">Review</button></td>
                </tr>
                <tr>
                  <td className="fw-bold">#TND-460</td>
                  <td>Hostel Painting & Renovation</td>
                  <td>15 Jun 2026</td>
                  <td><span className="badge bg-secondary">0 Bids</span></td>
                  <td><button className="btn btn-sm btn-outline-dark">Review</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Quick Issue Tender</h3>
          <div className="form-container">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="form-group">
                <label>Tender Title</label>
                <input type="text" placeholder="E.g., Plumbing Maintenance" />
              </div>
              <div className="form-group">
                <label>Budget Estimate (₹)</label>
                <input type="number" placeholder="Enter approx value" />
              </div>
              <div className="form-group">
                <label>Submission Deadline</label>
                <input type="date" />
              </div>
              <button type="button" className="form-submit mt-2">Publish Tender Publicly</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

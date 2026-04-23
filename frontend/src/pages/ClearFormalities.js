import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";

export default function ClearFormalities({ setPage }) {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    try {
      const res = await fetch("/api/visitor/logs");
      const data = await res.json();
      if (data.success) {
        // Show only active visitors (those who haven't checked out yet)
        setVisitors(data.visitors.filter(v => v.checkOutTime == null));
      }
    } catch (error) {
      console.error("Error fetching visitors", error);
    }
    setLoading(false);
  };

  const handleConfirmExit = async (id) => {
    try {
      const res = await fetch(`/api/visitor/checkout/${id}`, {
        method: "PUT"
      });
      const data = await res.json();
      if (data.success) {
        fetchVisitors(); // refresh list
      }
    } catch (error) {
      console.error("Error checking out visitor", error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("visitor")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Clear Visitor Formalities</h2>
        </div>
      </div>

      <div className="dashboard-panel">
        <h3 className="mb-4">Active Visitors - Departure Clearance</h3>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Visitor Name</th>
                <th>Host Student</th>
                <th>Check-In Time</th>
                <th>Payment Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">Loading active visitors...</td>
                </tr>
              ) : visitors.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">No active visitors. All clear!</td>
                </tr>
              ) : (
                visitors.map((visitor) => (
                  <tr key={visitor._id}>
                    <td className="fw-bold">{visitor.visitorName}</td>
                    <td>{visitor.hostStudent}</td>
                    <td>{new Date(visitor.checkInTime).toLocaleString()}</td>
                    <td>
                      {visitor.paymentStatus === "pending" ? (
                        <span className="badge bg-warning text-dark">Pending Fees</span>
                      ) : (
                        <span className="badge bg-success">Cleared</span>
                      )}
                    </td>
                    <td>
                      {visitor.paymentStatus === "pending" ? (
                        <button className="btn btn-sm btn-outline-dark fw-bold" disabled>
                          <i className="fa-solid fa-ban me-2"></i> Exit Blocked
                        </button>
                      ) : (
                        <button 
                          className="btn btn-sm btn-danger fw-bold"
                          onClick={() => handleConfirmExit(visitor._id)}
                        >
                          <i className="fa-solid fa-person-walking-arrow-right me-2"></i> Confirm Exit
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

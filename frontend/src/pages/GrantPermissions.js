import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";

export default function GrantPermissions({ setPage }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState("Rejected");
  const [actionMsg, setActionMsg] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/document");
      const data = await res.json();
      if (data.success) setApplications(data.documents);
    } catch (error) {
      console.error("Failed to fetch applications", error);
    }
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/document/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setApplications(prev =>
          prev.map(app => app._id === id ? { ...app, status } : app)
        );
        setActionMsg({ type: "success", text: `Application ${status} successfully!` });
        setTimeout(() => setActionMsg(null), 3000);
      } else {
        setActionMsg({ type: "danger", text: "Failed to update. Try again." });
        setTimeout(() => setActionMsg(null), 3000);
      }
    } catch (error) {
      console.error("Failed to update status", error);
      setActionMsg({ type: "danger", text: "Server error. Try again." });
      setTimeout(() => setActionMsg(null), 3000);
    }
    setUpdatingId(null);
  };

  const typeBadgeColor = (type) => {
    if (type === "Leave Application") return "bg-primary";
    if (type === "Late Entry Permission") return "bg-secondary";
    if (type === "Room Change Request") return "bg-info text-dark";
    if (type === "Maintenance Request") return "bg-warning text-dark";
    return "bg-dark";
  };

  const filteredApps = filter === "All"
    ? applications
    : applications.filter(a => a.status === filter);

  const pendingCount = applications.filter(a => a.status === "Pending").length;

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("warden")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Grant Permissions</h2>
        </div>
        <button className="btn btn-outline-primary" onClick={fetchApplications}>
          <i className="fa-solid fa-rotate-right me-2"></i>Refresh
        </button>
      </div>

      {/* Toast message */}
      {actionMsg && (
        <div className={`alert alert-${actionMsg.type} py-2 px-3 mb-3`} role="alert" style={{ fontSize: "0.9rem" }}>
          <i className={`fa-solid ${actionMsg.type === "success" ? "fa-circle-check" : "fa-circle-xmark"} me-2`}></i>
          {actionMsg.text}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {["Pending", "Approved", "Rejected", "All"].map(tab => (
          <button
            key={tab}
            className={`btn ${filter === tab ? "btn-dark" : "btn-outline-secondary"} btn-sm fw-bold px-4`}
            onClick={() => setFilter(tab)}
          >
            {tab}
            {tab === "Pending" && pendingCount > 0 && (
              <span className="badge bg-danger ms-2">{pendingCount}</span>
            )}
          </button>
        ))}
      </div>

      <div className="dashboard-panel">
        <h3 className="mb-4">
          {filter} Student Applications
          <span className="text-muted fs-6 ms-2">({filteredApps.length})</span>
        </h3>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Request Type</th>
                <th>Submitted On</th>
                <th>Reason / Details</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    <div className="spinner-border spinner-border-sm me-2"></div>Loading applications...
                  </td>
                </tr>
              ) : filteredApps.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No {filter.toLowerCase()} applications found.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app._id}>
                    <td className="fw-bold">
                      <i className="fa-solid fa-user me-2 text-muted"></i>
                      {app.student?.name || "Unknown Student"}
                      <br />
                      <small className="text-muted">{app.student?.email || ""}</small>
                    </td>
                    <td>
                      <span className={`badge ${typeBadgeColor(app.documentType)}`}>
                        {app.documentType}
                      </span>
                    </td>
                    <td className="text-muted" style={{ fontSize: "0.9rem" }}>
                      {new Date(app.uploadedAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </td>
                    <td style={{ maxWidth: "250px", fontSize: "0.9rem" }}>
                      {app.description || "—"}
                    </td>
                    <td>
                      <span className={`badge ${
                        app.status === "Approved" ? "bg-success" :
                        app.status === "Rejected" ? "bg-danger" :
                        "bg-warning text-dark"
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      {app.status === "Pending" ? (
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-success"
                            title="Approve"
                            disabled={updatingId === app._id}
                            onClick={() => updateStatus(app._id, "Approved")}
                          >
                            {updatingId === app._id ? <span className="spinner-border spinner-border-sm"></span> : <i className="fa-solid fa-check"></i>}
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            title="Reject"
                            disabled={updatingId === app._id}
                            onClick={() => updateStatus(app._id, "Rejected")}
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          title="Reset to Pending"
                          disabled={updatingId === app._id}
                          onClick={() => updateStatus(app._id, "Pending")}
                        >
                          <i className="fa-solid fa-rotate-left"></i>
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

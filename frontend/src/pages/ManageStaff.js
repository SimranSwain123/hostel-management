import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function ManageStaff({ setPage }) {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [actionMsg, setActionMsg] = useState(null);
  const [form, setForm] = useState({
    name: "", role: "", phone: "", shift: "Morning", salary: "", status: "Active"
  });

  useEffect(() => { fetchStaff(); }, []);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/staff");
      const data = await res.json();
      if (data.success) setStaffList(data.staff);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg({ type: "success", text: "Staff member added!" });
        setForm({ name: "", role: "", phone: "", shift: "Morning", salary: "", status: "Active" });
        setShowForm(false);
        fetchStaff();
      } else {
        setActionMsg({ type: "danger", text: data.message || "Failed to add staff." });
      }
    } catch (err) {
      setActionMsg({ type: "danger", text: "Server error." });
    }
    setTimeout(() => setActionMsg(null), 3000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this staff member?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/staff/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setStaffList(prev => prev.filter(s => s._id !== id));
        setActionMsg({ type: "success", text: "Staff member removed." });
      }
    } catch (err) {
      setActionMsg({ type: "danger", text: "Failed to remove." });
    }
    setDeletingId(null);
    setTimeout(() => setActionMsg(null), 3000);
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "Active" ? "On Leave" : "Active";
    try {
      const res = await fetch(`/api/staff/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setStaffList(prev => prev.map(s => s._id === id ? { ...s, status: newStatus } : s));
      }
    } catch (err) { console.error(err); }
  };

  const statusColor = (s) => s === "Active" ? "success" : s === "On Leave" ? "secondary" : "danger";

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("admin")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Manage Wardens & Staff</h2>
        </div>
        <button className="btn btn-success fw-bold px-4 py-2" onClick={() => setShowForm(!showForm)}>
          <i className={`fa-solid ${showForm ? "fa-xmark" : "fa-user-plus"} me-2`}></i>
          {showForm ? "Cancel" : "Onboard New Staff"}
        </button>
      </div>

      {actionMsg && (
        <div className={`alert alert-${actionMsg.type} py-2 px-3 mb-3`} style={{ fontSize: "0.9rem" }}>
          <i className={`fa-solid ${actionMsg.type === "success" ? "fa-circle-check" : "fa-circle-xmark"} me-2`}></i>
          {actionMsg.text}
        </div>
      )}

      {/* Add Staff Form */}
      {showForm && (
        <div className="dashboard-panel mb-4">
          <h3 className="mb-4">Add New Staff Member</h3>
          <form className="form-grid" onSubmit={handleAdd}>
            <div className="form-group">
              <label>Full Name <span className="text-danger">*</span></label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter name" required />
            </div>
            <div className="form-group">
              <label>Role / Designation <span className="text-danger">*</span></label>
              <input type="text" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Warden, Security, Cook" required />
            </div>
            <div className="form-group">
              <label>Phone <span className="text-danger">*</span></label>
              <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXXXXXXX" required />
            </div>
            <div className="form-group">
              <label>Shift <span className="text-danger">*</span></label>
              <select value={form.shift} onChange={e => setForm({ ...form, shift: e.target.value })} required>
                <option>Morning</option>
                <option>Evening</option>
                <option>Night</option>
              </select>
            </div>
            <div className="form-group">
              <label>Salary (₹)</label>
              <input type="number" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} placeholder="Monthly salary" />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option>Active</option>
                <option>On Leave</option>
              </select>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <button type="submit" className="form-submit mt-2">Add Staff Member</button>
            </div>
          </form>
        </div>
      )}

      {/* Staff Table */}
      <div className="dashboard-panel">
        <h3 className="mb-4">
          Current Active Personnel
          <span className="text-muted fs-6 ms-2">({staffList.length})</span>
        </h3>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Shift</th>
                <th>Contact</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-4">
                  <div className="spinner-border spinner-border-sm me-2"></div>Loading staff...
                </td></tr>
              ) : staffList.length === 0 ? (
                <tr><td colSpan="7" className="text-center text-muted py-4">
                  No staff records found. Click "Onboard New Staff" to add.
                </td></tr>
              ) : (
                staffList.map(s => (
                  <tr key={s._id}>
                    <td className="fw-bold"><i className="fa-solid fa-user me-2 text-muted"></i>{s.name}</td>
                    <td>{s.role}</td>
                    <td><span className="badge bg-info text-dark">{s.shift}</span></td>
                    <td>{s.phone}</td>
                    <td>{s.salary ? `₹${s.salary.toLocaleString()}` : "—"}</td>
                    <td>
                      <span
                        className={`badge bg-${statusColor(s.status)}`}
                        style={{ cursor: "pointer" }}
                        title="Click to toggle"
                        onClick={() => handleStatusToggle(s._id, s.status)}
                      >{s.status}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        disabled={deletingId === s._id}
                        onClick={() => handleDelete(s._id)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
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

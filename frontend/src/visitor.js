import React, { useState, useEffect } from "react";
import "./styles/dashboard.css";
import "./styles/form.css";

const API = "/api/visitor";

export default function Visitor({ setPage }) {
  const [form, setForm] = useState({
    visitorName: "",
    phone: "",
    aadhar: "",
    hostStudent: "",
    address: "",
  });
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [checkingOut, setCheckingOut] = useState(null);

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    try {
      const res = await fetch(`${API}/logs`);
      const data = await res.json();
      if (data.success) setVisitors(data.visitors);
    } catch (err) {
      console.error("Failed to fetch visitors:", err);
    }
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.visitorName.trim() || !form.phone.trim() || !form.hostStudent.trim()) {
      setMessage({ type: "warning", text: "Visitor Name, Phone, and Host Student are required." });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API}/log`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: `✅ Visitor "${form.visitorName}" logged successfully!` });
        setForm({ visitorName: "", phone: "", aadhar: "", hostStudent: "", address: "" });
        fetchVisitors();
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to log visitor." });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "Server error. Please try again." });
    }
    setLoading(false);
  };

  const handleCheckout = async (id) => {
    setCheckingOut(id);
    try {
      const res = await fetch(`${API}/checkout/${id}`, { method: "PUT" });
      const data = await res.json();
      if (data.success) fetchVisitors();
    } catch (err) {
      console.error("Checkout failed:", err);
    }
    setCheckingOut(null);
  };

  const handlePayClick = (visitorId) => {
    localStorage.setItem("selectedVisitorId", visitorId);
    setPage("visitor-payment");
  };

  const activeCount = visitors.filter((v) => !v.checkOutTime).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <i className="fa-solid fa-address-book" style={{ fontSize: "2rem", color: "var(--brand-primary)" }}></i>
          <h2 className="m-0">Visitor Entry Node</h2>
        </div>
        <span className="badge bg-warning text-dark fs-6">
          <i className="fa-solid fa-circle-dot me-1"></i>
          {activeCount} Active {activeCount === 1 ? "Visitor" : "Visitors"}
        </span>
      </div>

      <div className="dashboard-grid">
        {/* ── Left: Log Form ── */}
        <div className="dashboard-panel">
          <h3>Visitor Details Intake</h3>

          {message && (
            <div className={`alert alert-${message.type} mt-3`} role="alert">
              {message.text}
            </div>
          )}

          <div className="form-container mt-3">
            <form className="form-grid">
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Visitor Name <span className="text-danger">*</span></label>
                <input
                  type="text"
                  name="visitorName"
                  placeholder="Enter Full Name"
                  value={form.visitorName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Phone No. <span className="text-danger">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter Contact Number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Aadhar Number</label>
                <input
                  type="text"
                  name="aadhar"
                  placeholder="12-Digit Government ID"
                  value={form.aadhar}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Host Residing Student <span className="text-danger">*</span></label>
                <input
                  type="text"
                  name="hostStudent"
                  placeholder="Name & Room No. of Student being visited"
                  value={form.hostStudent}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Address</label>
                <textarea
                  name="address"
                  rows="2"
                  placeholder="Permanent or current address of visitor"
                  value={form.address}
                  onChange={handleChange}
                ></textarea>
              </div>
            </form>
            <button
              type="button"
              className="form-submit"
              style={{ marginTop: "20px" }}
              onClick={handleSubmit}
              disabled={loading}
            >
              <i className="fa-solid fa-user-plus me-2"></i>
              {loading ? "Logging..." : "Log Visitor"}
            </button>
          </div>

          {/* ── Quick Actions ── */}
          <h3 className="mt-4">Visitor Actions</h3>
          <div className="action-grid" style={{ gridTemplateColumns: "1fr" }}>
            <button className="action-btn" onClick={() => setPage("visitor-payment")}>
              <i className="fa-solid fa-file-invoice-dollar"></i> Process Payment
            </button>
            <button className="action-btn" onClick={() => setPage("clear-formalities")}>
              <i className="fa-solid fa-clipboard-check"></i> Clear Formalities
            </button>
          </div>
        </div>

        {/* ── Right: Live Visitor Log ── */}
        <div className="dashboard-panel">
          <h3>Live Visitor Log</h3>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Visitor</th>
                  <th>Host Student</th>
                  <th>Check-In</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visitors.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No visitor records found.
                    </td>
                  </tr>
                ) : (
                  visitors.map((v) => (
                    <tr key={v._id}>
                      <td>
                        <strong className="d-block">{v.visitorName}</strong>
                        <small className="text-muted">{v.phone}</small>
                      </td>
                      <td>{v.hostStudent}</td>
                      <td>
                        <small>{new Date(v.checkInTime).toLocaleString()}</small>
                      </td>
                      <td>
                        {v.checkOutTime ? (
                          <span className="badge bg-secondary">Checked Out</span>
                        ) : (
                          <span className="badge bg-success">Active</span>
                        )}
                      </td>
                      <td>
                        {!v.checkOutTime && (
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-success"
                              onClick={() => handlePayClick(v._id)}
                            >
                              <i className="fa-solid fa-indian-rupee-sign me-1"></i>Pay
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleCheckout(v._id)}
                              disabled={checkingOut === v._id}
                            >
                              {checkingOut === v._id ? "..." : "Check Out"}
                            </button>
                          </div>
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
    </div>
  );
}

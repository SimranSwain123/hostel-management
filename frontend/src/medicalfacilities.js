import React, { useState, useEffect } from "react";
import "./styles/dashboard.css";
import "./styles/form.css";

const API = "/api/medical";

export default function MedicalFacilities() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ reason: "", doctor: "Manish Sahu (Pharmacist)", notes: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3";

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await fetch(`${API}/records/${userId}`);
      const data = await res.json();
      if (data.success) {
        setRecords(data.records);
      }
    } catch (err) {
      console.error("Failed to fetch medical records:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.reason.trim()) {
      setMessage({ type: "warning", text: "Symptoms / Reason is required." });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API}/log`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student: userId, ...form }),
      });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ type: "success", text: "Consultation requested successfully!" });
        setForm({ reason: "", doctor: "Manish Sahu (Pharmacist)", notes: "" });
        fetchRecords();
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to submit request." });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "Server error. Please try again." });
    }
    setLoading(false);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center w-100 flex-wrap gap-3">
        <div className="d-flex align-items-center gap-3">
          <i className="fa-solid fa-truck-medical pulse-animation" style={{ fontSize: "2.5rem", color: "#e84118" }}></i>
          <h2 className="m-0">Medical Support center</h2>
        </div>
        <button className="btn btn-danger btn-lg d-flex align-items-center gap-2 fw-bold" style={{ background: "#e84118", border: "none", boxShadow: "0 4px 15px rgba(232, 65, 24, 0.4)" }}>
          <i className="fa-solid fa-phone-volume"></i> EMERGENCY: Call Ambulance
        </button>
      </div>

      <div className="dashboard-grid mt-4">
        {/* Left Side */}
        <div className="d-flex flex-column gap-4">
          <div className="dashboard-panel">
            <h3>Pharmacist Availability</h3>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center justify-content-between p-3 rounded" style={{ background: "rgba(0,45,114,0.05)" }}>
                <div>
                  <h5 className="m-0 fw-bold">Manish Sahu (Pharmacist)</h5>
                  <small className="text-muted">Mon - Sat (9:00 AM - 6:00 PM)</small>
                </div>
                <span className="badge bg-success">Available</span>
              </div>
              <div className="d-flex align-items-center justify-content-between p-3 rounded" style={{ background: "rgba(0,45,114,0.05)" }}>
                <div>
                  <h5 className="m-0 fw-bold">Emergency Ward Staff</h5>
                  <small className="text-muted">24/7 Availability</small>
                </div>
                <span className="badge bg-success">Available</span>
              </div>
            </div>
          </div>

          <div className="dashboard-panel">
            <h3>Health Records</h3>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Reason</th>
                    <th>Prescription</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-3">No medical records found.</td>
                    </tr>
                  ) : (
                    records.map((record) => (
                      <tr key={record._id}>
                        <td>{new Date(record.date).toLocaleDateString()}</td>
                        <td>
                          <strong>{record.reason}</strong><br/>
                          <small className="text-muted">{record.doctor}</small>
                        </td>
                        <td>{record.prescription || "Pending diagnosis"}</td>
                        <td>
                          <span className={`badge ${
                            record.status === 'Recovered' ? 'bg-success' : 
                            record.status === 'Healing' ? 'bg-info text-dark' : 
                            record.status === 'Scheduled' ? 'bg-primary' : 'bg-warning text-dark'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="dashboard-panel">
          <h3>Request Consultation</h3>
          <div className="form-container">
            {message && (
              <div className={`alert alert-${message.type} mb-3`} role="alert">
                {message.text}
              </div>
            )}
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="form-group">
                <label>Symptoms / Reason <span className="text-danger">*</span></label>
                <input 
                  type="text" 
                  name="reason"
                  placeholder="E.g., Headache, Fever..." 
                  value={form.reason}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Preferred Medical Staff</label>
                <select name="doctor" value={form.doctor} onChange={handleChange}>
                  <option value="Manish Sahu (Pharmacist)">Manish Sahu (Pharmacist)</option>
                  <option value="Emergency Ward Staff">Emergency Ward Staff</option>
                </select>
              </div>
              <div className="form-group">
                <label>Additional Notes</label>
                <textarea 
                  name="notes"
                  rows="3" 
                  placeholder="Briefly describe what you are feeling..."
                  value={form.notes}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button 
                type="button" 
                className="form-submit mt-3"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Booking..." : "Book Appointment"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

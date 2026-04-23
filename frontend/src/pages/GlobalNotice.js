import React, { useState } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

const API = "/api/notice";

export default function GlobalNotice({ setPage }) {
  const [form, setForm] = useState({
    targetAudience: "All Users (Staff, Wardens, Students)",
    title: "",
    content: "",
    isUrgent: false
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3"; // Fallback to a valid mock ObjectId

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleBroadcast = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      setMessage({ type: "warning", text: "Please provide a subject and body for the notice." });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch(`${API}/broadcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, author: userId }),
      });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ type: "success", text: "Global Notice broadcasted successfully!" });
        setForm({ ...form, title: "", content: "", isUrgent: false });
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to broadcast notice." });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "Server error. Please try again." });
    }
    setLoading(false);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("admin")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Issue Global Notice</h2>
        </div>
      </div>

      <div className="dashboard-panel" style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h3 className="mb-4">Compose Broadcast Message</h3>
        <div className="form-container">
          {message && (
            <div className={`alert alert-${message.type} mb-3`} role="alert">
              {message.text}
            </div>
          )}
          <form className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="form-group">
              <label>Target Audience</label>
              <select name="targetAudience" value={form.targetAudience} onChange={handleChange}>
                <option value="All Users (Staff, Wardens, Students)">All Users (Staff, Wardens, Students)</option>
                <option value="Only Students">Only Students</option>
                <option value="Only Wardens & Staff">Only Wardens & Staff</option>
              </select>
            </div>
            <div className="form-group">
              <label>Notice Subject / Headline <span className="text-danger">*</span></label>
              <input 
                type="text" 
                name="title"
                placeholder="E.g., Mandatory Hostel Maintenance on Sunday" 
                value={form.title}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Notice Body <span className="text-danger">*</span></label>
              <textarea 
                name="content"
                rows="6" 
                placeholder="Enter the exact details of the notice..."
                value={form.content}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="form-group">
              <label className="d-flex align-items-center gap-2">
                <input 
                  type="checkbox" 
                  name="isUrgent"
                  checked={form.isUrgent}
                  onChange={handleChange}
                  style={{ width: "auto" }} 
                /> Mark as Urgent / High Priority
              </label>
            </div>
            <button 
              type="button" 
              className="form-submit mt-3 w-100" 
              style={{ background: "var(--brand-primary)" }}
              onClick={handleBroadcast}
              disabled={loading}
            >
              {loading ? "Broadcasting..." : "Broadcast Notice"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

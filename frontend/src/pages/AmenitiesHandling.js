import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function AmenitiesHandling({ setPage }) {
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [amenity, setAmenity] = useState("Gym Equipment");
  const [priority, setPriority] = useState("Low");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchAmenities();
  }, []);

  const fetchAmenities = async () => {
    try {
      const res = await fetch("/api/amenity");
      const data = await res.json();
      if (data.success) {
        setAmenities(data.amenities);
      }
    } catch (error) {
      console.error("Failed to fetch amenities", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/amenity/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amenity, priority, description })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Issue logged successfully!" });
        setDescription("");
        fetchAmenities();
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to log issue." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "An error occurred." });
    }
    setLoading(false);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/amenity/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        fetchAmenities();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("warden")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Amenities Handling</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Report Maintenance Issue</h3>
          {message && (
            <div className={`alert alert-${message.type} mt-3 mb-0`} role="alert">
              {message.text}
            </div>
          )}
          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Affected Amenity <span className="text-danger">*</span></label>
                <select value={amenity} onChange={(e) => setAmenity(e.target.value)} required>
                  <option>Gym Equipment</option>
                  <option>Wi-Fi / Internet</option>
                  <option>Library AC</option>
                  <option>Water Purifier</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority Level <span className="text-danger">*</span></label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High (Urgent)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Issue Description <span className="text-danger">*</span></label>
                <textarea 
                  rows="3" 
                  placeholder="Describe the problem to be forwarded to maintenance..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="form-submit mt-3" disabled={loading}>
                {loading ? "Logging Issue..." : "Log Issue"}
              </button>
            </form>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Active Maintenance Tickets</h3>
          <ul className="list-group list-group-flush mt-3">
            {amenities.length === 0 ? (
              <p className="text-muted">No maintenance issues reported.</p>
            ) : (
              amenities.map((item) => (
                <li key={item._id} className="list-group-item bg-transparent d-flex justify-content-between align-items-center px-0 py-3 border-bottom">
                  <div>
                    <strong className="d-block">{item.amenity} - {item.description}</strong>
                    <small className={item.priority === 'High (Urgent)' ? 'text-danger' : 'text-muted'}>
                      {item.priority} Priority • {new Date(item.reportedAt).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <select 
                      className={`form-select form-select-sm badge ${
                        item.status === 'Resolved' ? 'bg-success' : 
                        item.status === 'Fixing' ? 'bg-warning text-dark' : 'bg-secondary'
                      }`}
                      value={item.status}
                      onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      style={{ width: "auto", backgroundImage: "none" }}
                    >
                      <option className="bg-white text-dark" value="Pending">Pending</option>
                      <option className="bg-white text-dark" value="Fixing">Fixing</option>
                      <option className="bg-white text-dark" value="Resolved">Resolved</option>
                    </select>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./styles/dashboard.css";
import "./styles/form.css";

export default function Warden({ setPage }) {
  const userId = localStorage.getItem("userId") || "";

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    joiningDate: "",
    dateOfBirth: "",
    bloodGroup: "",
    address: "",
    aadhar: "",
    bankDetails: ""
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    if (!userId) { setLoading(false); setIsEditing(true); return; }
    try {
      const res = await fetch(`/api/warden/profile/${userId}`);
      const data = await res.json();
      if (data.success && data.profile) {
        setProfile({
          name: data.profile.name || localStorage.getItem("userName") || "",
          phone: data.profile.phone || "",
          joiningDate: data.profile.joiningDate || "",
          dateOfBirth: data.profile.dateOfBirth || "",
          bloodGroup: data.profile.bloodGroup || "",
          address: data.profile.address || "",
          aadhar: data.profile.aadhar || "",
          bankDetails: data.profile.bankDetails || ""
        });
        setIsEditing(false);
      } else {
        setProfile(prev => ({ ...prev, name: localStorage.getItem("userName") || "" }));
        setIsEditing(true);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await fetch("/api/warden/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...profile })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Profile updated successfully!" });
        setIsEditing(false);
      } else {
        setMessage({ type: "danger", text: "Failed to update profile." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "Server error." });
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <i className="fa-solid fa-user-shield" style={{ fontSize: "2rem", color: "var(--brand-primary)" }}></i>
        <h2>Warden Dashboard</h2>
      </div>

      <div className="dashboard-grid">
        {/* Left - Profile */}
        <div className="dashboard-panel">
          <h3>Warden Profile</h3>
          {message && <div className={`alert alert-${message.type} mt-3`}>{message.text}</div>}

          {loading ? (
            <p className="text-muted mt-3">Loading profile...</p>
          ) : isEditing ? (
            <div className="form-container mt-3">
              <form className="form-grid" onSubmit={handleSave}>

                <div className="form-group">
                  <label>Full Name <span className="text-danger">*</span></label>
                  <input type="text" name="name" value={profile.name} onChange={handleChange} placeholder="Enter full name" required />
                </div>

                <div className="form-group">
                  <label>Phone Number <span className="text-danger">*</span></label>
                  <input type="tel" name="phone" value={profile.phone} onChange={handleChange} placeholder="Enter phone number" required />
                </div>

                <div className="form-group">
                  <label>Joining Date</label>
                  <input type="date" name="joiningDate" value={profile.joiningDate} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Date of Birth</label>
                  <input type="date" name="dateOfBirth" value={profile.dateOfBirth} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select name="bloodGroup" value={profile.bloodGroup} onChange={handleChange}>
                    <option value="">-- Select --</option>
                    <option>A+</option><option>A-</option>
                    <option>B+</option><option>B-</option>
                    <option>AB+</option><option>AB-</option>
                    <option>O+</option><option>O-</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Aadhar Number</label>
                  <input type="text" name="aadhar" value={profile.aadhar} onChange={handleChange} placeholder="12-digit Aadhar number" maxLength={12} />
                </div>

                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Address</label>
                  <input type="text" name="address" value={profile.address} onChange={handleChange} placeholder="Enter residential address" />
                </div>

                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Bank Details</label>
                  <input type="text" name="bankDetails" value={profile.bankDetails} onChange={handleChange} placeholder="Account No / IFSC / Bank Name" />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <p className="text-muted" style={{ fontSize: "0.8rem" }}><span className="text-danger">*</span> Required fields</p>
                </div>

                <div style={{ gridColumn: "1 / -1", display: "flex", gap: "10px" }}>
                  <button type="submit" className="form-submit flex-grow-1 mt-2">Save Profile</button>
                  <button type="button" className="btn btn-outline-secondary mt-2" onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
              </form>
            </div>
          ) : (
            <div className="mt-3">
              <div className="table-responsive">
                <table className="table table-borderless align-middle">
                  <tbody>
                    <tr>
                      <th className="ps-0" style={{ width: "140px", color: "var(--brand-primary)" }}>Name</th>
                      <td className="fw-bold">{profile.name || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Phone</th>
                      <td>{profile.phone || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Joining Date</th>
                      <td>{profile.joiningDate || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Date of Birth</th>
                      <td>{profile.dateOfBirth || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Blood Group</th>
                      <td>{profile.bloodGroup || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Aadhar No.</th>
                      <td>{profile.aadhar || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Address</th>
                      <td>{profile.address || "—"}</td>
                    </tr>
                    <tr>
                      <th className="ps-0" style={{ color: "var(--brand-primary)" }}>Bank Details</th>
                      <td>{profile.bankDetails || "—"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <button
                type="button"
                className="btn btn-outline-dark mt-2 w-100 fw-bold"
                onClick={() => setIsEditing(true)}
              >
                <i className="fa-solid fa-pen-to-square me-2"></i>Edit Profile Info
              </button>
            </div>
          )}
        </div>

        {/* Right - Administrative Controls (unchanged) */}
        <div className="dashboard-panel">
          <h3>Administrative Controls</h3>
          <div className="action-grid" style={{ gridTemplateColumns: "1fr" }}>
            <button className="action-btn" onClick={() => setPage("manage-attendance")}>
              <i className="fa-solid fa-clipboard-user"></i> Manage Attendance
            </button>
            <button className="action-btn" onClick={() => setPage("warden-log")}>
              <i className="fa-solid fa-right-left"></i> Log Entry/Exit
            </button>
            <button className="action-btn" onClick={() => setPage("amenities-handling")}>
              <i className="fa-solid fa-couch"></i> Amenities Handling
            </button>
            <button className="action-btn" onClick={() => setPage("tender-management")}>
              <i className="fa-solid fa-file-signature"></i> Tender Management
            </button>
            <button className="action-btn" onClick={() => setPage("grant-permissions")}>
              <i className="fa-solid fa-stamp"></i> Grant Permissions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./styles/dashboard.css";
import "./styles/form.css";

export default function Student({ setPage }) {
  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3";

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    year: "",
    branch: "",
    registrationNo: "",
    roomNo: "",
    address: "",
    aadhar: "",
    parentsDetails: "",
    bankDetails: ""
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`/api/student/profile/${userId}`);
      const data = await res.json();
      if (data.success && data.profile) {
        setProfile({
          name: data.profile.user?.name || "",
          phone: data.profile.phone || "",
          year: data.profile.year || "",
          branch: data.profile.branch || "",
          registrationNo: data.profile.registrationNo || "",
          roomNo: data.profile.roomNo || "",
          address: data.profile.address || "",
          aadhar: data.profile.aadhar || "",
          parentsDetails: data.profile.parentsDetails || "",
          bankDetails: data.profile.bankDetails || ""
        });
        setIsEditing(false); // If profile exists, show read-only details
      } else {
        setIsEditing(true); // new user, show form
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
      const res = await fetch("/api/student/profile", {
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
      setMessage({ type: "danger", text: "Error server side." });
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <i className="fa-solid fa-user-graduate" style={{ fontSize: "2rem", color: "var(--brand-primary)" }}></i>
        <h2>Student Dashboard</h2>
      </div>

      <div className="dashboard-grid">
        {/* Left Side - Details View/Form */}
        <div className="dashboard-panel">
          <h3>Student Profile</h3>
          {message && <div className={`alert alert-${message.type} mt-3`}>{message.text}</div>}
          
          {loading ? (
            <p className="text-muted mt-3">Loading profile...</p>
          ) : isEditing ? (
            <div className="form-container mt-3">
              <form className="form-grid" onSubmit={handleSave}>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" value={profile.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Phone No.</label>
                  <input type="tel" name="phone" value={profile.phone} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input type="number" name="year" value={profile.year} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Branch</label>
                  <input type="text" name="branch" value={profile.branch} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Registration No.</label>
                  <input type="text" name="registrationNo" value={profile.registrationNo} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Room No.</label>
                  <input type="text" name="roomNo" value={profile.roomNo} onChange={handleChange} required />
                </div>
                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Address</label>
                  <input type="text" name="address" value={profile.address} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Aadhar No.</label>
                  <input type="text" name="aadhar" value={profile.aadhar} onChange={handleChange} />
                </div>
                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Parents' Details</label>
                  <input type="text" name="parentsDetails" value={profile.parentsDetails} onChange={handleChange} />
                </div>
                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label>Bank Details</label>
                  <input type="text" name="bankDetails" value={profile.bankDetails} onChange={handleChange} />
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
                    <tr><th className="ps-0" style={{width: "120px", color: "var(--brand-primary)"}}>Name</th><td className="fw-bold">{profile.name || '-'}</td></tr>
                    <tr><th className="ps-0" style={{color: "var(--brand-primary)"}}>Room No.</th><td>{profile.roomNo || '-'}</td></tr>
                    <tr><th className="ps-0" style={{color: "var(--brand-primary)"}}>Branch/Year</th><td>{profile.branch} (Year {profile.year})</td></tr>
                    <tr><th className="ps-0" style={{color: "var(--brand-primary)"}}>Phone</th><td>{profile.phone}</td></tr>
                    <tr><th className="ps-0" style={{color: "var(--brand-primary)"}}>Reg. No.</th><td>{profile.registrationNo}</td></tr>
                    <tr><th className="ps-0" style={{color: "var(--brand-primary)"}}>Address</th><td>{profile.address}</td></tr>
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

        {/* Right Side - Actions mapped from Class Diagram */}
        <div className="dashboard-panel">
          <h3>Student Actions</h3>
          <div className="action-grid mt-3" style={{ gridTemplateColumns: "1fr" }}>
            <button className="action-btn" onClick={() => setPage("make-payment")}>
              <i className="fa-solid fa-credit-card"></i> Make Payment
            </button>
            <button className="action-btn" onClick={() => setPage("student-log")}>
              <i className="fa-solid fa-door-open"></i> Log In/Out Entry
            </button>
            <button className="action-btn" onClick={() => setPage("upload-app")}>
              <i className="fa-solid fa-file-arrow-up"></i> Upload Application
            </button>
            <button className="action-btn" onClick={() => setPage("upload-docs")}>
              <i className="fa-solid fa-folder-open"></i> Upload Documents
            </button>
            <button className="action-btn" onClick={() => setPage("secretary-election")}>
              <i className="fa-solid fa-check-to-slot"></i> Secretary Election
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

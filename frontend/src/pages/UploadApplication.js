import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function UploadApplication({ setPage }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [documentType, setDocumentType] = useState("Leave Application");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState(null);
  
  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3";

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await fetch(`/api/document/student/${userId}`);
      const data = await res.json();
      if (data.success) {
        setDocuments(data.documents);
      }
    } catch (error) {
      console.error("Error fetching documents", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      // Mocking the fileURL since actual multer upload is outside current scope
      const res = await fetch("/api/document/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          student: userId, 
          documentType, 
          description: `Subject: ${subject} | ${description}`,
          fileUrl: "/mock-uploads/file.pdf"
        })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Application submitted successfully!" });
        setSubject("");
        setDescription("");
        fetchDocuments();
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to submit application." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "An error occurred." });
    }
    setLoading(false);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("student")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Upload Application</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Submit a Formal Request</h3>
          {message && (
            <div className={`alert alert-${message.type} mt-3 mb-0`} role="alert">
              {message.text}
            </div>
          )}
          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Application Type <span className="text-danger">*</span></label>
                <select value={documentType} onChange={(e) => setDocumentType(e.target.value)} required>
                  <option>Leave Application</option>
                  <option>Room Change Request</option>
                  <option>Maintenance Request</option>
                  <option>Late Entry Permission</option>
                </select>
              </div>
              <div className="form-group">
                <label>Subject <span className="text-danger">*</span></label>
                <input 
                  type="text" 
                  placeholder="Brief subject line" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Detailed Application <span className="text-danger">*</span></label>
                <textarea 
                  rows="5" 
                  placeholder="Write your application here..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <div className="form-group">
                <label>Supporting Document (Optional)</label>
                <input type="file" className="form-control" />
              </div>
              <button type="submit" className="form-submit mt-3" disabled={loading}>
                {loading ? "Submitting..." : "Submit to Warden"}
              </button>
            </form>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Application Status</h3>
          <ul className="list-group list-group-flush mt-3">
            {documents.length === 0 ? (
              <p className="text-muted">No applications submitted yet.</p>
            ) : (
              documents.map((doc) => (
                <li key={doc._id} className="list-group-item bg-transparent d-flex justify-content-between align-items-center px-0 py-3 border-bottom">
                  <div>
                    <strong className="d-block">{doc.documentType}</strong>
                    <small className="text-muted">{new Date(doc.uploadedAt).toLocaleDateString()}</small>
                  </div>
                  <span className={`badge ${
                    doc.status === 'Approved' ? 'bg-success' : 
                    doc.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'
                  }`}>
                    {doc.status}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

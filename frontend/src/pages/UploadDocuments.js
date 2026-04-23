import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function UploadDocuments({ setPage }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [documentType, setDocumentType] = useState("Aadhar Card / Govt ID");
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
        setDocuments(data.documents.filter(doc => !doc.description)); // Filtering out applications since they have description, files don't in our current mock separation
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
      const res = await fetch("/api/document/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          student: userId, 
          documentType,
          fileUrl: "/mock-uploads/document.pdf"
        })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Document uploaded successfully!" });
        fetchDocuments();
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to upload document." });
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
          <h2 className="m-0">Upload Documents</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Secure Document Vault</h3>
          {message && (
            <div className={`alert alert-${message.type} mt-3 mb-0`} role="alert">
              {message.text}
            </div>
          )}
          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Document Category <span className="text-danger">*</span></label>
                <select value={documentType} onChange={(e) => setDocumentType(e.target.value)} required>
                  <option>Aadhar Card / Govt ID</option>
                  <option>Previous Semester Marksheet</option>
                  <option>Anti-Ragging Affidavit</option>
                  <option>Medical Certificate</option>
                  <option>Bank Passbook (First Page)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Select File <span className="text-danger">*</span></label>
                <input type="file" className="form-control" required />
                <small className="text-muted mt-1">Allowed formats: PDF, JPG, PNG (Max 5MB)</small>
              </div>
              <button type="submit" className="form-submit mt-3" disabled={loading}>
                {loading ? "Uploading..." : "Upload & Save"}
              </button>
            </form>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Verified Documents</h3>
          <div className="table-responsive mt-3">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center text-muted">No documents uploaded yet.</td>
                  </tr>
                ) : (
                  documents.map((doc) => (
                    <tr key={doc._id}>
                      <td className="fw-bold">{doc.documentType}</td>
                      <td>
                        <span className={`badge ${
                          doc.status === 'Approved' ? 'bg-success' : 
                          doc.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'
                        }`}>
                          {doc.status === 'Pending' ? 'Under Review' : doc.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-dark me-2">
                          <i className="fa-solid fa-eye"></i>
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
    </div>
  );
}

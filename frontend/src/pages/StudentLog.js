import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function StudentLog({ setPage }) {
  const [logs, setLogs] = useState([]);
  const [destination, setDestination] = useState("");
  const [expectedReturn, setExpectedReturn] = useState("");

  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3";

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`/api/movement/logs/${userId}`);
      const data = await res.json();
      if (data.success) setLogs(data.logs);
    } catch (error) {
      console.error(error);
    }
  };

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleLog = async (type) => {
    if (type === 'OUT' && !destination.trim()) {
      setMessage({ type: 'warning', text: 'Destination is required when logging OUT.' });
      return;
    }
    
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/movement/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          user: userId, 
          destination, 
          expectedReturn: type === 'OUT' ? expectedReturn : null,
          type 
        })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: `Successfully logged ${type}!` });
        setDestination("");
        setExpectedReturn("");
        fetchLogs();
      } else {
        setMessage({ type: 'danger', text: data.message || 'Failed to log.' });
      }
    } catch (error) {
       setMessage({ type: 'danger', text: 'An error occurred server-side.' });
    }
    setLoading(false);
  };
  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("student")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Log In/Out Entry</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Record Movement</h3>
          {message && (
            <div className={`alert alert-${message.type} mt-3 mb-0`} role="alert">
              {message.text}
            </div>
          )}
          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div className="form-group">
                <label>Leaving For <span className="text-danger">*</span></label>
                <input 
                  type="text" 
                  placeholder="E.g., Hometown, Market, Library" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Expected Return Time</label>
                <input 
                  type="datetime-local" 
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(e.target.value)}
                />
              </div>
              <button 
                type="button" 
                onClick={() => handleLog('OUT')} 
                className="form-submit mt-3" 
                style={{ background: "#dc3545" }}
                disabled={loading}
              >
                <i className="fa-solid fa-person-walking-arrow-right me-2"></i> 
                {loading ? "Logging..." : "Log OUT of Hostel"}
              </button>
              <button 
                type="button" 
                onClick={() => handleLog('IN')} 
                className="form-submit mt-2" 
                style={{ background: "#198754" }}
                disabled={loading}
              >
                <i className="fa-solid fa-person-walking-arrow-loop-left me-2"></i> 
                {loading ? "Logging..." : "Log IN to Hostel"}
              </button>
            </form>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Recent Logs</h3>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Timestamp</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, index) => (
                  <tr key={index}>
                    <td>
                      <span className={`badge ${log.type === 'IN' ? 'bg-success' : 'bg-danger'}`}>
                        {log.type}
                      </span>
                    </td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                    <td>{log.destination || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

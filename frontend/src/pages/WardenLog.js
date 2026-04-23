import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";

export default function WardenLog({ setPage }) {
  const [allLogs, setAllLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/movement/logs");
      const data = await res.json();
      if (data.success) setAllLogs(data.logs);
    } catch (error) {
      console.error("Failed to fetch logs", error);
    }
    setLoading(false);
  };

  // Filter logs by date and search
  const filteredLogs = allLogs.filter(log => {
    const logDate = new Date(log.timestamp).toISOString().split('T')[0];
    const matchDate = filterDate ? logDate === filterDate : true;
    const studentName = log.user?.name || "";
    const matchSearch = search
      ? studentName.toLowerCase().includes(search.toLowerCase()) ||
        (log.destination || "").toLowerCase().includes(search.toLowerCase())
      : true;
    return matchDate && matchSearch;
  });

  const outCount = filteredLogs.filter(l => l.type === "OUT").length;
  const inCount = filteredLogs.filter(l => l.type === "IN").length;
  const lateCount = filteredLogs.filter(l =>
    l.type === "OUT" && l.expectedReturn && new Date() > new Date(l.expectedReturn)
  ).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("warden")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Log Entry / Exit Review</h2>
        </div>
        <button className="btn btn-outline-primary" onClick={fetchLogs}>
          <i className="fa-solid fa-rotate-right me-2"></i>Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="dashboard-grid mb-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold text-success">{inCount}</span>
          <p className="m-0 text-muted">Logged IN</p>
        </div>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold text-danger">{outCount}</span>
          <p className="m-0 text-muted">Logged OUT</p>
        </div>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold" style={{ color: "orange" }}>{lateCount}</span>
          <p className="m-0 text-muted">Late Returns</p>
        </div>
      </div>

      <div className="dashboard-panel">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <h3>Real-time Student Movement</h3>
          <div className="d-flex gap-2 flex-wrap">
            <input
              type="text"
              className="form-control"
              placeholder="Search student or destination..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "220px" }}
            />
            <input
              type="date"
              className="form-control"
              value={filterDate}
              onChange={e => setFilterDate(e.target.value)}
              style={{ width: "160px" }}
            />
            {filterDate && (
              <button className="btn btn-outline-secondary" onClick={() => setFilterDate("")}>
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Type</th>
                <th>Timestamp</th>
                <th>Destination</th>
                <th>Expected Return</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    <div className="spinner-border spinner-border-sm me-2"></div>Loading logs...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No movement logs found{filterDate ? ` for ${filterDate}` : ""}.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const isLate = log.type === "OUT" && log.expectedReturn && new Date() > new Date(log.expectedReturn);
                  return (
                    <tr key={log._id} className={isLate ? "table-danger" : ""}>
                      <td className="fw-bold">
                        <i className="fa-solid fa-user me-2 text-muted"></i>
                        {log.user?.name || "Unknown Student"}
                      </td>
                      <td>
                        <span className={`badge ${log.type === "IN" ? "bg-success" : "bg-danger"}`}>
                          <i className={`fa-solid ${log.type === "IN" ? "fa-arrow-right-to-bracket" : "fa-arrow-right-from-bracket"} me-1`}></i>
                          {log.type}
                        </span>
                      </td>
                      <td className="text-muted" style={{ fontSize: "0.9rem" }}>
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td>{log.destination || "—"}</td>
                      <td>
                        {log.expectedReturn
                          ? <span className={isLate ? "text-danger fw-bold" : ""}>
                              {new Date(log.expectedReturn).toLocaleString()}
                            </span>
                          : "—"}
                      </td>
                      <td>
                        {log.type === "IN" ? (
                          <span className="badge bg-success">Inside Hostel</span>
                        ) : isLate ? (
                          <span className="badge bg-danger">⚠ Overdue</span>
                        ) : (
                          <span className="badge bg-warning text-dark">Outside</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

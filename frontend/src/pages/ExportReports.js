import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function ExportReports({ setPage }) {
  const [reportType, setReportType] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [payments, setPayments] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  const fetchReport = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (reportType !== "All") params.append("type", reportType);
      if (fromDate) params.append("from", fromDate);
      if (toDate) params.append("to", toDate);

      const res = await fetch(`/api/payment/report?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPayments(data.payments);
        setTotal(data.total);
        setFetched(true);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Export as CSV
  const exportCSV = () => {
    if (payments.length === 0) return;
    const headers = ["Student Name", "Email", "Type", "Amount (₹)", "Transaction ID", "Status", "Date"];
    const rows = payments.map(p => [
      p.user?.name || "N/A",
      p.user?.email || "N/A",
      p.type,
      p.amount,
      p.transactionId,
      p.status,
      new Date(p.date).toLocaleDateString("en-IN")
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `iHostel_Financial_Report_${reportType}_${fromDate || "all"}_to_${toDate || "now"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const typeColor = (t) => {
    if (t === "Hostel Fee") return "bg-primary";
    if (t === "Mess Bill") return "bg-success";
    if (t === "Fine") return "bg-danger";
    if (t === "Visitor Pass") return "bg-info text-dark";
    return "bg-secondary";
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("admin")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Export Financial Reports</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left - Filter Panel */}
        <div className="dashboard-panel">
          <h3>Generate Custom Report</h3>
          <div className="form-container">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={fetchReport}>
              <div className="form-group">
                <label>Report Type</label>
                <select value={reportType} onChange={e => setReportType(e.target.value)}>
                  <option value="All">All Transactions</option>
                  <option value="Hostel Fee">Hostel Fee</option>
                  <option value="Mess Bill">Mess Bill</option>
                  <option value="Fine">Fine</option>
                  <option value="Visitor Pass">Visitor Pass</option>
                </select>
              </div>
              <div className="form-group">
                <label>From Date</label>
                <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label>To Date</label>
                <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
              </div>
              <button type="submit" className="form-submit mt-3 w-100" disabled={loading}>
                <i className="fa-solid fa-magnifying-glass me-2"></i>
                {loading ? "Fetching..." : "Generate Report"}
              </button>
            </form>
          </div>

          {/* Summary */}
          {fetched && (
            <div className="mt-4">
              <div className="dashboard-panel text-center py-3" style={{ background: "linear-gradient(135deg, var(--brand-primary), #1a4a7b)" }}>
                <p className="text-white m-0" style={{ fontSize: "0.85rem" }}>Total Collected</p>
                <h3 className="text-white fw-bold mb-0">₹{total.toLocaleString("en-IN")}</h3>
                <small className="text-white" style={{ opacity: 0.8 }}>{payments.length} transactions</small>
              </div>
              <button className="btn btn-success w-100 mt-3 fw-bold" onClick={exportCSV}>
                <i className="fa-solid fa-file-csv me-2"></i>Export as CSV
              </button>
            </div>
          )}
        </div>

        {/* Right - Results Table */}
        <div className="dashboard-panel">
          <h3 className="mb-4">
            {fetched ? `Results (${payments.length})` : "Payment Records"}
          </h3>
          {!fetched ? (
            <p className="text-muted">Set filters and click <strong>Generate Report</strong> to view transactions.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Student</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Txn ID</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.length === 0 ? (
                    <tr><td colSpan="6" className="text-center text-muted py-4">No transactions found for selected filters.</td></tr>
                  ) : (
                    payments.map(p => (
                      <tr key={p._id}>
                        <td className="fw-bold">{p.user?.name || "N/A"}</td>
                        <td><span className={`badge ${typeColor(p.type)}`}>{p.type}</span></td>
                        <td className="fw-bold text-success">₹{p.amount?.toLocaleString("en-IN")}</td>
                        <td style={{ fontSize: "0.8rem" }} className="text-muted">{p.transactionId}</td>
                        <td>
                          <span className={`badge ${p.status === "Success" ? "bg-success" : p.status === "Failed" ? "bg-danger" : "bg-warning text-dark"}`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="text-muted" style={{ fontSize: "0.85rem" }}>
                          {new Date(p.date).toLocaleDateString("en-IN")}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

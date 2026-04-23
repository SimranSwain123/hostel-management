import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

const API = "/api/visitor";

const STAY_OPTIONS = [
  { label: "1 Day  (₹500)", days: 1, price: 500 },
  { label: "2 Days (₹1000)", days: 2, price: 1000 },
  { label: "3 Days (₹1500)", days: 3, price: 1500 },
];
const MESS_COST_PER_DAY = 250;

export default function VisitorPayment({ setPage }) {
  const [visitors, setVisitors] = useState([]);
  const [paidVisitors, setPaidVisitors] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [stayIdx, setStayIdx] = useState(0);
  const [messPass, setMessPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const res = await fetch(`${API}/logs`);
      const data = await res.json();
      if (data.success) {
        // Unpaid/active visitors for the payment form
        setVisitors(data.visitors.filter((v) => v.paymentStatus !== "paid"));
        // Paid visitors for history panel
        setPaidVisitors(data.visitors.filter((v) => v.paymentStatus === "paid"));
      }

      const storedId = localStorage.getItem("selectedVisitorId");
      if (storedId) {
        setSelectedId(storedId);
        localStorage.removeItem("selectedVisitorId"); // clear it so it doesn't stick
      }
    } catch (err) {
      console.error("Failed to fetch visitors:", err);
    }
  };

  const stayOption = STAY_OPTIONS[stayIdx];
  const messCost = messPass ? stayOption.days * MESS_COST_PER_DAY : 0;
  const totalAmount = stayOption.price + messCost;

  const handlePayment = async () => {
    if (!selectedId) {
      setMessage({ type: "warning", text: "Please select a visitor first." });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API}/payment/${selectedId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentStatus: "paid",
          amount: totalAmount,
          stayDays: stayOption.days,
          messPass,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: `✅ Payment of ₹${totalAmount} recorded successfully!` });
        setSelectedId("");
        setStayIdx(0);
        setMessPass(false);
        fetchAll();
      } else {
        setMessage({ type: "danger", text: data.message || "Payment update failed." });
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
          <button className="btn btn-light rounded-circle" onClick={() => setPage("visitor")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Visitor Payment Gateway</h2>
        </div>
        <span className="badge bg-primary fs-6">
          <i className="fa-solid fa-indian-rupee-sign me-1"></i>
          {paidVisitors.length} Paid
        </span>
      </div>

      <div className="dashboard-grid">
        {/* ── Left: Payment Form ── */}
        <div className="dashboard-panel">
          <h3>Guest Room / Stay Charges</h3>

          {message && (
            <div className={`alert alert-${message.type} mt-3`} role="alert">
              {message.text}
            </div>
          )}

          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }}>

              {/* Visitor selector */}
              <div className="form-group">
                <label>Select Visitor <span className="text-danger">*</span></label>
                <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                  <option value="">-- Choose a visitor --</option>
                  {visitors.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.visitorName} — {v.hostStudent}
                    </option>
                  ))}
                </select>
                {visitors.length === 0 && (
                  <small className="text-muted">No unpaid visitors found.</small>
                )}
              </div>

              <div className="form-grid">
                {/* Stay duration */}
                <div className="form-group">
                  <label>Duration of Stay</label>
                  <select value={stayIdx} onChange={(e) => setStayIdx(Number(e.target.value))}>
                    {STAY_OPTIONS.map((opt, i) => (
                      <option key={i} value={i}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Mess pass */}
                <div className="form-group">
                  <label>Additional Mess Pass</label>
                  <select
                    value={messPass ? "yes" : "no"}
                    onChange={(e) => setMessPass(e.target.value === "yes")}
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes (+₹{MESS_COST_PER_DAY}/day)</option>
                  </select>
                </div>
              </div>

              {/* Charge breakdown */}
              <div className="form-group border-top pt-3 mt-2">
                <label>Charge Breakdown</label>
                <div className="d-flex justify-content-between text-muted mb-1">
                  <span>Room Charges ({stayOption.days} day{stayOption.days > 1 ? "s" : ""})</span>
                  <span>₹ {stayOption.price.toLocaleString()}</span>
                </div>
                {messPass && (
                  <div className="d-flex justify-content-between text-muted mb-1">
                    <span>Mess Pass ({stayOption.days} × ₹{MESS_COST_PER_DAY})</span>
                    <span>₹ {messCost.toLocaleString()}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between fw-bold mt-2 fs-5 text-success border-top pt-2">
                  <span>Total</span>
                  <span>₹ {totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="button"
                className="form-submit mt-3"
                onClick={handlePayment}
                disabled={loading}
              >
                <i className="fa-solid fa-credit-card me-2"></i>
                {loading ? "Processing..." : "Confirm & Record Payment"}
              </button>
            </form>
          </div>
        </div>

        {/* ── Right: Payment History ── */}
        <div className="dashboard-panel">
          <h3>Visitor Payment History</h3>
          {paidVisitors.length === 0 ? (
            <p className="text-muted mt-3">No payments recorded yet.</p>
          ) : (
            <ul className="list-group list-group-flush">
              {paidVisitors.map((v) => (
                <li
                  key={v._id}
                  className="list-group-item bg-transparent px-0 py-3 d-flex justify-content-between align-items-center border-bottom"
                >
                  <div>
                    <strong className="d-block">{v.visitorName}</strong>
                    <small className="text-muted">
                      {v.stayDays} Day{v.stayDays > 1 ? "s" : ""} Guest Room
                      {v.messPass ? " + Mess" : ""} — {v.hostStudent}
                    </small>
                    <small className="d-block text-muted">
                      {new Date(v.checkInTime).toLocaleDateString()}
                    </small>
                  </div>
                  <span className="badge bg-success fs-6">₹ {(v.amount || 0).toLocaleString()} Paid</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

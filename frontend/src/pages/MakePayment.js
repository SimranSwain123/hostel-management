import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function MakePayment({ setPage }) {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Hostel Fee");
  const [message, setMessage] = useState(null);
  
  const userId = localStorage.getItem("userId") || "5f8f8c44b54764421b7156c3";

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await fetch(`/api/payment/${userId}`);
      const data = await res.json();
      if (data.success) {
        setPayments(data.payments);
      }
    } catch (error) {
      console.error("Error fetching payments", error);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const transactionId = "TXN" + Math.floor(Math.random() * 100000000);
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          user: userId, 
          type, 
          amount: Number(amount), 
          transactionId 
        })
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: `Payment successful! TXN ID: ${transactionId}` });
        setAmount("");
        fetchPayments();
      } else {
        setMessage({ type: "danger", text: data.message || "Payment failed." });
      }
    } catch (error) {
      setMessage({ type: "danger", text: "An error occurred during payment processing." });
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
          <h2 className="m-0">Make Payment</h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Payment Details</h3>
          {message && (
            <div className={`alert alert-${message.type} mt-3 mb-0`} role="alert">
              {message.text}
            </div>
          )}
          <div className="form-container mt-3">
            <form className="form-grid" style={{ gridTemplateColumns: "1fr" }} onSubmit={handlePayment}>
              <div className="form-group">
                <label>Amount (₹) <span className="text-danger">*</span></label>
                <input 
                  type="number" 
                  placeholder="Enter amount" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required 
                  min="1"
                />
              </div>
              <div className="form-group">
                <label>Payment Purpose <span className="text-danger">*</span></label>
                <select value={type} onChange={(e) => setType(e.target.value)} required>
                  <option>Hostel Fee</option>
                  <option>Mess Bill</option>
                  <option>Fine</option>
                </select>
              </div>
              <div className="form-group">
                <label>Card Number <span className="text-danger">*</span></label>
                <input type="text" placeholder="XXXX-XXXX-XXXX-XXXX" required pattern="\d{4}-\d{4}-\d{4}-\d{4}" title="Format: XXXX-XXXX-XXXX-XXXX" />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Expiry <span className="text-danger">*</span></label>
                  <input type="text" placeholder="MM/YY" required pattern="(0[1-9]|1[0-2])\/?([0-9]{2})" title="Format: MM/YY" />
                </div>
                <div className="form-group">
                  <label>CVV <span className="text-danger">*</span></label>
                  <input type="password" placeholder="***" required maxLength="3" pattern="\d{3}" title="Format: 3 digits" />
                </div>
              </div>
              <button type="submit" className="form-submit mt-3" disabled={loading}>
                {loading ? "Processing..." : "Process Payment"}
              </button>
            </form>
          </div>
        </div>

        <div className="dashboard-panel">
          <h3>Recent Transactions</h3>
          <ul className="list-group list-group-flush mt-3">
            {payments.length === 0 ? (
              <p className="text-muted">No transactions found.</p>
            ) : (
              payments.map((payment) => (
                <li key={payment._id} className="list-group-item bg-transparent d-flex justify-content-between align-items-center px-0 py-3 border-bottom">
                  <div>
                    <strong className="d-block">{payment.type}</strong>
                    <small className="text-muted">{new Date(payment.date).toLocaleDateString()} • ₹{payment.amount}</small>
                  </div>
                  <span className={`badge ${payment.status === 'Success' ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {payment.status}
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

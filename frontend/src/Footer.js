import React from "react";
import "./styles/footer.css";

export default function Footer({ setPage }) {
  return (
    <footer className="footer-container">
      <div className="footer-grid">
        <div className="footer-section">
          <h3><i className="fa-solid fa-graduation-cap text-primary me-2"></i> GCEK iHostel</h3>
          <p className="text-muted mt-3">
            Government College of Engineering, Keonjhar<br />
            Jamunalia, Old Town, Keonjhar<br />
            Odisha 758002
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Navigation</h4>
          <ul className="footer-links">
            <li onClick={() => setPage("home")}>Home</li>
            <li onClick={() => setPage("amenities")}>Campus Amenities</li>
            <li onClick={() => setPage("festivals")}>Events & Occasions</li>
            <li onClick={() => setPage("medical")}>Medical Support</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Portals</h4>
          <ul className="footer-links">
            <li onClick={() => setPage("student")}>Student Dashboard</li>
            <li onClick={() => setPage("warden")}>Warden Panel</li>
            <li onClick={() => setPage("admin")}>Admin Console</li>
            <li onClick={() => setPage("visitor")}>Visitor Entry</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact & Support</h4>
          <div className="d-flex flex-column gap-2 mt-3">
            <span className="text-muted"><i className="fa-solid fa-phone me-2"></i> +91 6766 213180</span>
            <span className="text-muted"><i className="fa-solid fa-envelope me-2"></i> hostel@gcekjr.ac.in</span>
            <div className="social-icons mt-3">
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin"></i>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="m-0 text-muted">&copy; {new Date().getFullYear()} GCEK Hostel Management System. All rights reserved.</p>
        <p className="m-0 text-muted small">Powered by Next-Gen Web Technologies</p>
      </div>
    </footer>
  );
}

import React from "react";
import "./styles/home.css";

function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <h1>iHostel Management System</h1>
        <p>
          A smart web-based solution for managing hostel operations efficiently,
          securely, and digitally.
        </p>
      </div>

      <div className="home-cards">
        <div className="card">
          <h3>Student Module</h3>
          <p>Room allocation, complaints, attendance and notices.</p>
        </div>

        <div className="card">
          <h3>Warden Module</h3>
          <p>Manage students, rooms, records and approvals.</p>
        </div>

        <div className="card">
          <h3>Visitor & Records</h3>
          <p>Visitor entry management and digital record keeping.</p>
        </div>

        <div className="card">
          <h3>Medical & Festivals</h3>
          <p>Emergency medical support and hostel event updates.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

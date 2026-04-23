import React, { useState, useEffect } from "react";
import "./styles/homepage.css";

export default function HomePage({ setPage }) {
  const [activeHostel, setActiveHostel] = useState(0);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetch("/api/notice")
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          // Show only top 5 recent notices on the home page to keep it clean
          setNotices(data.notices.slice(0, 5));
        }
      })
      .catch(console.error);
  }, []);

  const hostels = [
    {
      name: "MTHR",
      img: "/mthr.jpeg",
      desc: "Spacious rooms with modern amenities, 24/7 security, and dedicated study halls ,laundry, and recreation facilities for girls from 1st to 4th year.",
      capacity: "200 Students",
      rooms: "50 Rooms",
      type: "Girls Hostel"
    },
    {
      name: "VHR",
      img: "/vhr.jpg.jpeg",
      desc: "A comfortable night-time retreat equipped with high-speed Wi-Fi, mess facility, and round-the-clock support.",
      capacity: "180 Students",
      rooms: "45 Rooms",
      type: "Boys Hostel"
    },
    {
      name: "APJHR",
      img: "/apjhr.jpg.jpeg",
      desc: "A safe and homely environment for boys students with dedicated wardens, laundry, and recreation facilities.",
      capacity: "150 Students",
      rooms: "40 Rooms",
      type: "Boys Hostel"
    }
  ];

  const authorities = [
    {
      name: "Dr. Subhashree Panda",
      designation: "Superintendent",
      hostel:"MTHR",
      email: "spanda@gcekbpatna.ac.in",
      phone: "+91 9439817215",
      icon: "fa-user-tie",
      color: "#1a4a7b"
    },
    {
      name: "Dr. Deepa Das",
      designation: "Superintendent",
      hostel:"MTHR",
      email: "deepadas@gcekbpatna.ac.in",
      phone: "+91 9937326185",
      icon: "fa-building-user",
      color: "#2d6a4f"
    },
    {
      name: "Dr. Sushil Bhoi",
      designation: "Superintendent",
      hostel:"APJHR",
      email: "skbhoi@gcekbpatna.ac.in",
      phone: "+91 9861103466",
      icon: "fa-building-user",
      color: "#2d6a4f"
    },
    {
      name: "Dr. Rajendra Prasad Nayak",
      designation: " Superintendent",
      hostel:"VHR",
      email: "rpnayak@gcekbpatna.ac.in",
      phone: "+91 9778812899",
      icon: "fa-user-shield",
      color: "#6d4c8b"
    }
  ];

  const festivals = [
    { name: "Diwali Celebration", desc: "Students illuminate the campus with diyas, rangoli, and fireworks." },
    { name: "Fresher's Welcome", desc: "Grand welcome ceremony for new students with cultural performances." },
    { name: "Annual Sports Day", desc: "Inter-hostel sports competitions fostering team spirit and fitness." },
    { name: "Cultural Fest", desc: "Music, dance, drama and art events showcasing student talent." }
  ];

  return (
    <div className="homepage">

      {/* ─── HERO ─── */}
      <section className="hp-hero" style={{ backgroundImage: "url('/hostel1.png')" }}>
        <div className="hp-hero-overlay">
          <span className="hp-hero-tag">GCEK PREMIER LIVING</span>
          <h1 className="hp-hero-title">Welcome to GCEK<br />Hostel Management System</h1>
          <p className="hp-hero-sub">
            Comfortable and secure hostel facilities for students. Experience an environment
            designed for academic excellence and personal growth.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <button className="hp-btn-outline" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
              Explore More
            </button>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <div className="hp-stats-bar">
        <div className="hp-stat"><span className="hp-stat-num">500+</span><small>Students</small></div>
        <div className="hp-stat"><span className="hp-stat-num">98%</span><small>Security</small></div>
        <div className="hp-stat"><span className="hp-stat-num">3</span><small>Hostel Blocks</small></div>
        <div className="hp-stat"><span className="hp-stat-num">4.8★</span><small>Rating</small></div>
      </div>

      {/* ─── NOTICE BOARD ─── */}
      {notices.length > 0 && (
        <section className="hp-section" style={{ background: "rgba(0, 45, 114, 0.03)", padding: "50px 20px" }}>
          <div className="hp-section-inner" style={{ maxWidth: "1000px" }}>
            <div className="hp-section-label" style={{ color: "#e84118", fontWeight: "bold" }}>Latest Updates</div>
            <h2 className="hp-section-title">Notice Board</h2>
            <div className="d-flex flex-column gap-3 mt-4">
              {notices.map((n, i) => (
                <div 
                  key={i} 
                  className="p-4 bg-white rounded shadow-sm d-flex flex-column" 
                  style={{ borderLeft: `5px solid ${n.isUrgent ? "#e84118" : "var(--brand-primary)"}`, transition: "transform 0.2s ease" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(5px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
                >
                  <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                    <h4 className="m-0 fw-bold" style={{ color: "var(--text-dark)" }}>{n.title}</h4>
                    {n.isUrgent && <span className="badge bg-danger px-3 py-2 rounded-pill"><i className="fa-solid fa-bell me-1"></i> URGENT</span>}
                  </div>
                  <p className="mb-3" style={{ color: "#555", lineHeight: "1.6" }}>{n.content}</p>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-auto pt-3 border-top">
                    <small className="text-muted fw-bold">
                      <i className="fa-solid fa-users me-2 text-primary"></i> 
                      Target: {n.targetAudience}
                    </small>
                    <small className="text-muted">
                      <i className="fa-regular fa-clock me-1"></i> {new Date(n.datePosted).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── ABOUT ─── */}
      <section id="about" className="hp-section hp-about">
        <div className="hp-section-inner">
          <div className="hp-section-label">About Hostel</div>
          <h2 className="hp-section-title">More Than Just a Place to Sleep</h2>
          <p className="hp-about-text">
            GCEK provides more than just a place to sleep. We offer a community where students
            can thrive, collaborate, and focus on their futures with world-class amenities and 24/7 support.
          </p>
          <div className="hp-amenities-grid">
            {[
              { icon: "fa-wifi", label: "Hi-Speed Wi-Fi" },
              { icon: "fa-shield-halved", label: "24/7 Security" },
              { icon: "fa-utensils", label: "Cafeteria" },
              { icon: "fa-broom", label: "Housekeeping" },
              { icon: "fa-kit-medical", label: "Medical Aid" },
              { icon: "fa-dumbbell", label: "Recreation" }
            ].map((a, i) => (
              <div key={i} className="hp-amenity-card">
                <i className={`fa-solid ${a.icon}`}></i>
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOSTEL GALLERY ─── */}
      <section className="hp-section hp-hostels">
        <div className="hp-section-inner">
          <div className="hp-section-label">Our Hostels</div>
          <h2 className="hp-section-title">Three Hostel Blocks of GCEK</h2>
          <p className="hp-about-text">Explore the living spaces designed to make your stay comfortable, safe, and productive.</p>

          {/* Tab Selector */}
          <div className="hp-hostel-tabs">
            {hostels.map((h, i) => (
              <button
                key={i}
                className={`hp-hostel-tab ${activeHostel === i ? "active" : ""}`}
                onClick={() => setActiveHostel(i)}
              >
                {h.name}
              </button>
            ))}
          </div>

          {/* Hostel Display */}
          <div className="hp-hostel-display">
            <div className="hp-hostel-img-wrap">
              <img src={hostels[activeHostel].img} alt={hostels[activeHostel].name} className="hp-hostel-img" />
              <span className="hp-hostel-type-badge">{hostels[activeHostel].type}</span>
            </div>
            <div className="hp-hostel-info">
              <h3>{hostels[activeHostel].name}</h3>
              <p>{hostels[activeHostel].desc}</p>
              <div className="hp-hostel-meta">
                <div className="hp-meta-card">
                  <i className="fa-solid fa-users"></i>
                  <div>
                    <strong>{hostels[activeHostel].capacity}</strong>
                    <small>Total Capacity</small>
                  </div>
                </div>
                <div className="hp-meta-card">
                  <i className="fa-solid fa-door-open"></i>
                  <div>
                    <strong>{hostels[activeHostel].rooms}</strong>
                    <small>Available Rooms</small>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── FESTIVALS ─── */}
      <section className="hp-section hp-festivals">
        <div className="hp-section-inner">
          <div className="hp-section-label">Campus Life</div>
          <h2 className="hp-section-title">Festival Celebrations at GCEK</h2>
          <p className="hp-about-text">Life at GCEK hostel goes beyond academics — we celebrate every festival with full enthusiasm!</p>

          <div className="hp-festival-layout">
            <div className="hp-festival-img-wrap">
              <img src="/diwalifront.jpeg" alt="Festival Celebrations" className="hp-festival-img" />
              <div className="hp-festival-img-overlay">
                <i className="fa-solid fa-music" style={{ fontSize: "2rem" }}></i>
                <span>Vibrant Hostel Life</span>
              </div>
            </div>
            <div className="hp-festival-cards">
              {festivals.map((f, i) => (
                <div key={i} className="hp-festival-card">
                  <div className="hp-festival-num">0{i + 1}</div>
                  <div>
                    <strong>{f.name}</strong>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── AUTHORITIES ─── */}
      <section className="hp-section hp-authorities">
        <div className="hp-section-inner">
          <div className="hp-section-label">Hostel Authorities</div>
          <h2 className="hp-section-title">Meet Our Administration</h2>
          <p className="hp-about-text">Our dedicated team of hostel authorities ensures a safe, disciplined, and supportive environment for all students.</p>

          <div className="hp-authority-grid">
            {authorities.map((a, i) => (
              <div key={i} className="hp-authority-card">
                <div className="hp-authority-avatar" style={{ background: a.color }}>
                  <i className={`fa-solid ${a.icon}`}></i>
                </div>
                <h4 className="hp-authority-name">{a.name}</h4>
                <span className="hp-authority-designation">{a.designation}</span>
                {a.hostel && <span className="badge bg-primary text-white mt-1 mb-2 px-3 py-1" style={{ borderRadius: "20px" }}>{a.hostel}</span>}
                <div className="hp-authority-contact">
                  <a href={`mailto:${a.email}`}>
                    <i className="fa-solid fa-envelope me-2"></i>{a.email}
                  </a>
                  <a href={`tel:${a.phone}`}>
                    <i className="fa-solid fa-phone me-2"></i>{a.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



    </div>
  );
}

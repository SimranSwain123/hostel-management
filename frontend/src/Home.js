import React from "react";
import "./styles/home.css";

function Home({ setPage }) {
  return (
    <div className="home" style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      padding: "20px",
      backgroundImage: "url('/landscape.jpeg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed"
    }}>
      
      <div className="glass-panel d-flex flex-column flex-lg-row overflow-hidden" style={{ 
        maxWidth: "1200px", 
        width: "100%", 
        padding: 0, 
        border: "1px solid rgba(255, 255, 255, 0.2)", 
        boxShadow: "0 15px 35px rgba(0,0,0,0.2)", 
        borderRadius: "20px",
        background: "rgba(90, 130, 90, 0.6)", // Greenish translucent tint
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)"
      }}>
        
        {/* Left Side: Illustration / Welcome */}
        <div className="landing-left d-flex flex-column align-items-center justify-content-center text-center p-5" style={{ flex: "1", background: "transparent", color: "white" }}>
          <div className="illustration-placeholder mb-4">
            <i className="fa-solid fa-users-rectangle" style={{ fontSize: "8rem", color: "rgba(255,255,255,0.9)" }}></i>
          </div>
          <h1 className="fw-bold mb-3" style={{ fontSize: "3rem", letterSpacing: "2px" }}>WELCOME</h1>
          <p className="lead" style={{ opacity: 0.9 }}>
            iHostel Management System.<br/>
            Premium living powered by smart technology.
          </p>
        </div>

        {/* Right Side: Sign In / Dashboard Options */}
        <div className="landing-right p-5 d-flex flex-column justify-content-center" style={{ flex: "1.2", background: "transparent" }}>
          <div className="mb-5 text-center text-lg-start">
            <h2 className="fw-bold" style={{ color: "white", fontSize: "2.5rem", textShadow: "1px 1px 3px rgba(0,0,0,0.3)" }}>Sign In</h2>
            <p className="fs-5 mt-2" style={{ color: "rgba(255, 255, 255, 0.9)" }}>
              Already have an account? Log in below. If not, you can <span onClick={() => setPage("signup")} style={{ color: "#ffd700", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>Sign Up</span> to create one.
            </p>
          </div>

          <h4 className="mb-4 text-center text-lg-start" style={{ color: "white", fontWeight: "600", textShadow: "1px 1px 2px rgba(0,0,0,0.3)" }}>Select Your Role to Continue</h4>
          
          <div className="dashboard-grid align-items-center gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", display: "grid" }}>
            
            <div className="dashboard-panel text-center hover-glow" style={{ cursor: "pointer", padding: "20px" }} onClick={() => setPage("login")}>
              <i className="fa-solid fa-user-graduate mb-2" style={{ fontSize: "2rem", color: "var(--brand-accent)" }}></i>
              <h4 className="mt-2">Student</h4>
              <p className="text-muted m-0" style={{ fontSize: "0.8rem" }}>Login to your dashboard</p>
            </div>
            
            <div className="dashboard-panel text-center hover-glow" style={{ cursor: "pointer", padding: "20px" }} onClick={() => setPage("login")}>
              <i className="fa-solid fa-user-shield mb-2" style={{ fontSize: "2rem", color: "var(--brand-accent)" }}></i>
              <h4 className="mt-2">Warden</h4>
              <p className="text-muted m-0" style={{ fontSize: "0.8rem" }}>Login to your dashboard</p>
            </div>

            <div className="dashboard-panel text-center hover-glow" style={{ cursor: "pointer", padding: "20px" }} onClick={() => setPage("login")}>
              <i className="fa-solid fa-user-tie mb-2" style={{ fontSize: "2rem", color: "var(--brand-accent)" }}></i>
              <h4 className="mt-2">Admin</h4>
              <p className="text-muted m-0" style={{ fontSize: "0.8rem" }}>Login to your dashboard</p>
            </div>

            <div className="dashboard-panel text-center hover-glow" style={{ cursor: "pointer", padding: "20px" }} onClick={() => setPage("visitor")}>
               <i className="fa-solid fa-users mb-2" style={{ fontSize: "2rem", color: "var(--brand-accent)" }}></i>
               <h4 className="mt-2">Others & Visitors</h4>
               <p className="text-muted m-0" style={{ fontSize: "0.8rem" }}>Explore facilities</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;

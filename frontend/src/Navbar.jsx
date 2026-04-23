import React from "react";

function Navbar({ setPage, setIsSidebarOpen, userName, setUserName }) {
  const userInitial = userName ? userName.charAt(0).toUpperCase() : null;

  const handleLogout = () => {
    localStorage.clear();
    if (setUserName) setUserName("");
    setPage("home");
  };

  return (
    <nav className="navbar navbar-expand-lg px-4 flex-nowrap" style={{ position: "fixed", top: 0, width: "100%", zIndex: 1030, backgroundColor:"wheat", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
      <div className="container-fluid">

        {/* Logo */}
        <a
          className="navbar-brand fw-bold d-flex align-items-center"
          onClick={() => setPage("home")}
          style={{ cursor: "pointer", gap: "10px", color: "var(--brand-primary)" }}
        >
          <img src="/logo.png" alt="Logo" width="40" height="40" style={{ objectFit: 'contain', borderRadius: '50%' }} onError={(e) => e.target.style.display = 'none'} />
          iHostel
        </a>

        {/* Content */}
        <div className="d-flex align-items-center w-100 justify-content-end" id="navbarMenu">

          {/* Center Menu */}
          <ul className="navbar-nav mx-auto gap-2 gap-md-4 d-none d-lg-flex flex-row align-items-center">

            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("campus")}>Home</span>
            </li>
            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("visitor")}>Visitor Entry</span>
            </li>
            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("records")}>Records Archive</span>
            </li>
            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("festivals")}>Festivals</span>
            </li>
            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("medical")}>Medical Facilities</span>
            </li>
            <li className="nav-item">
              <span className="nav-link fw-bold" style={{ cursor: "pointer", color: "var(--text-dark)" }} onClick={() => setPage("amenities")}>Amenities</span>
            </li>

            {/* Profile link — only shown when logged in */}
            {userInitial && (
              <li className="nav-item">
                <span
                  className="nav-link fw-bold"
                  style={{ cursor: "pointer", color: "var(--brand-primary)" }}
                  onClick={() => {
                    const role = localStorage.getItem("userRole");
                    if (role) setPage(role);
                  }}
                >
                  Profile
                </span>
              </li>
            )}

          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* Sign In button for non-logged-in users */}
            {!userInitial && (
              <button
                className="btn btn-sm fw-bold px-3"
                style={{ background: "var(--brand-primary)", color: "white", borderRadius: "8px" }}
                onClick={() => setPage("login")}
              >
                <i className="fa-solid fa-right-to-bracket me-2"></i>Sign In
              </button>
            )}

            {/* Profile Dropdown */}
            <ul className="navbar-nav d-flex flex-row">
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle d-flex align-items-center justify-content-center"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={{ cursor: "pointer" }}
                >
                  {userInitial ? (
                    <div style={{
                      width: "35px", 
                      height: "35px", 
                      borderRadius: "50%", 
                      backgroundColor: "var(--brand-primary, #007bff)", 
                      color: "white", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "1.2rem"
                    }}>
                      {userInitial}
                    </div>
                  ) : (
                    <span style={{ fontSize: "1.5rem" }}>👤</span>
                  )}
                </span>

                <ul className="dropdown-menu dropdown-menu-end" style={{ position: "absolute" }}>
                  {userInitial ? (
                    <>
                      <li>
                        <span className="dropdown-item fw-bold text-muted" style={{ fontSize: "0.8rem" }}>
                          {localStorage.getItem("userName") || ""}
                        </span>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <span className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => {
                          const role = localStorage.getItem("userRole");
                          if (role) setPage(role);
                        }}>
                          <i className="fa-solid fa-gauge me-2"></i>My Dashboard
                        </span>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <span className="dropdown-item text-danger" style={{ cursor: "pointer" }} onClick={handleLogout}>
                          <i className="fa-solid fa-right-from-bracket me-2"></i>Logout
                        </span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <span className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => setPage("login")}>
                          <i className="fa-solid fa-right-to-bracket me-2"></i>Login
                        </span>
                      </li>
                      <li>
                        <span className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => setPage("signup")}>
                          <i className="fa-solid fa-user-plus me-2"></i>Sign Up
                        </span>
                      </li>
                    </>
                  )}
                </ul>
              </li>
            </ul>

            {/* Hamburger for Sliding Sidebar (for mobile / other links) */}
            <button 
              className="btn btn-light rounded-circle d-flex align-items-center justify-content-center d-lg-none" 
              style={{ width: "40px", height: "40px", border: "1px solid var(--border-light)" }}
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="fa-solid fa-bars" style={{ color: "var(--brand-primary)" }}></i>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
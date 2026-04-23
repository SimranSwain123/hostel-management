import React from "react";
import "./styles/sidebar.css";

export default function Sidebar({ isOpen, setIsOpen, setPage }) {
  const handleNavigation = (page) => {
    setPage(page);
    setIsOpen(false);
  };

  return (
    <>
      {/* Overlay to dim background when sidebar is open */}
      <div 
        className={`sidebar-overlay ${isOpen ? "show" : ""}`} 
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sliding Sidebar */}
      <div className={`sidebar glass-panel ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>More Modules</h3>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <ul className="sidebar-menu">
          <li onClick={() => handleNavigation("visitor")}>
            <i className="fa-solid fa-address-book"></i> Visitor Entry
          </li>
          <li onClick={() => handleNavigation("records")}>
            <i className="fa-solid fa-folder-open"></i> Records Archive
          </li>
          <li onClick={() => handleNavigation("festivals")}>
            <i className="fa-solid fa-masks-theater"></i> Occasions & Festivals
          </li>
          <li onClick={() => handleNavigation("medical")}>
            <i className="fa-solid fa-heart-pulse"></i> Medical Facilities
          </li>
          <li onClick={() => handleNavigation("amenities")}>
            <i className="fa-solid fa-dumbbell"></i> Amenities
          </li>
        </ul>
      </div>
    </>
  );
}

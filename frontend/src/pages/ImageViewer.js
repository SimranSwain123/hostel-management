import React, { useEffect, useState } from "react";

export default function ImageViewer({ setPage }) {
  const [imgSrc, setImgSrc] = useState("");
  const [backPage, setBackPage] = useState("home");

  useEffect(() => {
    setImgSrc(localStorage.getItem("viewingImage"));
    setBackPage(localStorage.getItem("viewingImageBackPage") || "home");
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(10, 15, 20, 0.98)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999
    }}>
      <div style={{ position: 'absolute', top: '30px', left: '30px', zIndex: 10000 }}>
        <button 
          className="btn btn-outline-light d-flex align-items-center gap-2 px-4 py-2" 
          onClick={() => setPage(backPage)}
          style={{ borderRadius: '30px', fontWeight: 'bold' }}
        >
          <i className="fa-solid fa-arrow-left"></i> Back to Gallery
        </button>
      </div>
      
      {imgSrc ? (
        <img 
          src={imgSrc} 
          alt="Full Screen View" 
          style={{ 
            maxWidth: '90vw', 
            maxHeight: '85vh', 
            objectFit: 'contain', 
            borderRadius: '12px', 
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)'
          }} 
          className="animate-fade-in"
        />
      ) : (
        <h4 className="text-white">Image not found</h4>
      )}
    </div>
  );
}

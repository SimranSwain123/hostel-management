import React, { useState } from "react";
import "./styles/dashboard.css";

const CoverFlowSlider = ({ images, onImageSelect }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const handleImageClick = (i, img) => {
    if (activeIndex === i) {
      if (onImageSelect) onImageSelect(img);
    } else {
      setActiveIndex(i);
    }
  };

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      height: '180px', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      overflow: 'hidden',
      marginTop: '20px'
    }}>
      {images.map((img, i) => {
        const offset = i - activeIndex;
        const absOffset = Math.abs(offset);
        const zIndex = 100 - absOffset;
        
        // Calculate transform values
        const scale = Math.max(0.6, 1 - absOffset * 0.15);
        const translateX = offset * 50; // Distance between cards
        const rotateY = offset === 0 ? 0 : (offset > 0 ? -35 : 35);
        const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.1;

        return (
          <img 
            key={i}
            src={img}
            alt={`Gallery image ${i + 1}`}
            onClick={() => handleImageClick(i, img)}
            style={{
              position: 'absolute',
              width: '140px',
              height: '110px',
              objectFit: 'cover',
              borderRadius: '8px',
              border: '3px solid white',
              boxShadow: offset === 0 ? '0 10px 20px rgba(0,0,0,0.5)' : '0 4px 8px rgba(0,0,0,0.3)',
              transition: 'all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
              transform: `perspective(800px) translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
              zIndex: zIndex,
              opacity: opacity,
              cursor: 'pointer',
              filter: offset === 0 ? 'none' : 'brightness(0.7)'
            }}
          />
        );
      })}
    </div>
  );
};

export default function Festivals() {
  const [expandedFestival, setExpandedFestival] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const festivals = [
    { 
      name: "Diwali Celebration", 
       
      desc: "Grand lighting, rangoli competitions, and special mess menu.",
      images: ["/diwali1.jpeg", "/diwali2.jpeg", "/diwali3.jpeg"]
    },
    { 
      name: "Saraswati Pooja", 
     
      desc: "Worship of the Goddess of Knowledge with traditional rituals and cultural events.",
      images: ["/SaraswatiPuja1.jpeg","/SaraswatiPuja2.jpeg","/SaraswatiPuja3.jpeg"]
    },
    { 
      name: "Vishwakarma Pooja", 
   
      desc: "Honoring the divine architect with workshop decorations and community feast.",
      images: ["/VishwakarmaPuja1.jpeg"]
    },
    { 
      name: "Ganesh Pooja", 
      desc: "Celebrating the arrival of Lord Ganesha with a beautiful pandal and daily aartis.",
      images:["GaneshPuja1.jpeg"]
    },
    { 
      name: "Freshers Welcome", 
        desc: "Grand celebration for the new members of our hostel.",
      images:["FresherDay1.jpeg", "FresherDay2.jpeg", "FresherDay3.jpeg"]
    }
  ];

  const handleExplore = (name) => {
    setExpandedFestival(expandedFestival === name ? null : name);
  };

  return (
    <div 
      className="dashboard" 
      style={{
        backgroundImage: "linear-gradient(rgba(10, 15, 30, 0.75), rgba(10, 15, 30, 0.75)), url('/landscape.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh"
      }}
    >
      <div className="dashboard-header d-flex justify-content-between align-items-center w-100 mb-5">
        <div className="d-flex align-items-center gap-3">
          <i className="fa-solid fa-masks-theater pulse-animation" style={{ fontSize: "2.5rem", color: "var(--brand-accent)" }}></i>
          <h2 className="m-0"> Occasions</h2>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {festivals.map((fest, index) => (
          <div className="dashboard-panel text-center hover-glow" key={index} style={{ animationDelay: `${index * 0.2}s` }}>
            <h3 className="mb-2" style={{ color: "var(--brand-primary)" }}>{fest.name}</h3>
            <span className="badge bg-warning text-dark mb-3 px-3 py-2">{fest.date}</span>
            <p className="text-muted">{fest.desc}</p>
            <button 
              className="btn btn-outline-primary btn-sm mt-2"
              onClick={() => handleExplore(fest.name)}
            >
              {expandedFestival === fest.name ? "Hide Gallery" : "Explore"}
            </button>
            
            {expandedFestival === fest.name && fest.images && (
              <div className="animate-fade-in">
                <CoverFlowSlider images={fest.images} onImageSelect={setSelectedImage} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Image Modal Pop-up */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
          }}
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="btn btn-outline-light" 
            style={{ position: 'absolute', top: '20px', right: '20px', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            onClick={() => setSelectedImage(null)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <img 
            src={selectedImage} 
            alt="Expanded view" 
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              objectFit: 'contain',
              borderRadius: '10px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }}
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
}

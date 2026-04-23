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
      marginTop: '15px'
    }}>
      {images.map((img, i) => {
        const offset = i - activeIndex;
        const absOffset = Math.abs(offset);
        const zIndex = 100 - absOffset;
        
        const scale = Math.max(0.6, 1 - absOffset * 0.15);
        const translateX = offset * 50;
        const rotateY = offset === 0 ? 0 : (offset > 0 ? -35 : 35);
        const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.1;

        return (
          <img 
            key={i}
            src={img}
            alt={`Amenity view ${i + 1}`}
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

export default function Amenities() {
  const [expandedAmenity, setExpandedAmenity] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const amenitiesList = [
    { 
      name: "Library & Study Room", 
      icon: "fa-book-open", 
      desc: "Quiet study zones open 24/7 with vast resources.",
      images: ["/Library1.jpeg", "/Library2.jpeg", "/Library3.jpeg", "/Library4.jpeg"]
    },
    { name: "Gym & Fitness Area", icon: "fa-dumbbell", desc: "Equipped with modern fitness machines and weights.",
      images: ["/GYM1.jpeg", "/GYM2.jpeg", "/GYM3.jpeg"]
     },
    { name: "Spa & Wellness", icon: "fa-spa", desc: "Relaxation therapies and massage chairs.",
      images: ["/spa.jpeg"]
     },
    { name: "Indoor Games", icon: "fa-table-tennis-paddle-ball", desc: "Table tennis, carrom, and board games.",
      images: ["/indoor1.jpeg", "/indoor2.jpeg", "/indoor3.png"]

     },
    { name: "High-Speed Wi-Fi", icon: "fa-wifi", desc: "Seamless internet coverage across the campus.",
      images: ["/wifi.jpeg"]
     },
    { name: "Cafeteria & Mess", icon: "fa-utensils", desc: "Nutritious and hygienic food served daily.",
      images: ["/canteen.jpeg", "/cafe1.jpeg", "/cafe2.jpeg"]
     }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header text-center w-100 justify-content-center flex-column">
        <h2>Hostel Amenities</h2>
        <p className="text-muted">Premium facilities for an incredible campus experience</p>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        {amenitiesList.map((amenity, index) => (
          <div className="dashboard-panel" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
            <div className="d-flex align-items-center gap-3 mb-3">
              <i className={`fa-solid ${amenity.icon}`} style={{ fontSize: "2rem", color: "var(--brand-primary)" }}></i>
              <h3 className="m-0 border-0 pb-0">{amenity.name}</h3>
            </div>
            <p className="text-muted mb-0">{amenity.desc}</p>
            {amenity.images && (
              <button 
                className="btn btn-outline-primary btn-sm mt-3"
                onClick={() => setExpandedAmenity(expandedAmenity === amenity.name ? null : amenity.name)}
              >
                {expandedAmenity === amenity.name ? "Hide Gallery" : "Explore"}
              </button>
            )}
            {expandedAmenity === amenity.name && amenity.images && (
              <div className="animate-fade-in mt-2">
                <CoverFlowSlider images={amenity.images} onImageSelect={setSelectedImage} />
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

import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import HeroImage1 from "../../image/Hero.jpg";
import HeroImage2 from "../../image/Hero2.jpg";
import HeroImage3 from "../../image/Hero3.jpg";

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      img: HeroImage1,
      title: "Welcome to",
      highlight: "K-TECH",
      subtitle: "Discover the latest in tech gadgets and accessories. Premium quality products at unbeatable prices."
    },
    {
      img: HeroImage2,
      title: "Experience",
      highlight: "INNOVATION",
      subtitle: "Cutting-edge technology designed for your lifestyle. Explore our new summer collection."
    },
    {
      img: HeroImage3,
      title: "Premium",
      highlight: "GADGETS",
      subtitle: "Only the best brands in the industry. Shop with confidence and upgrade your setup today."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div style={styles.heroContainer}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@400;700;900&display=swap');
          
          /* The "Slide in from Left" Text Animation */
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-100px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          .animate-left {
            animation: slideInLeft 0.8s ease-out forwards;
          }

          .hero-btn-primary:hover {
            background-color: #0056b3 !important;
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0,123,255,0.4);
          }
          
          .hero-btn-secondary:hover {
            background-color: #ffffff !important;
            color: #000000 !important;
            transform: translateY(-2px);
          }
          
          @media (max-width: 768px) {
            .hero-content {
              padding: 20px !important;
              text-align: center !important;
              align-items: center !important;
            }
            .hero-title { font-size: 32px !important; }
            .hero-subtitle { font-size: 16px !important; }
            .button-group { justify-content: center; }
          }
        `}
      </style>
      
      {/* 1. Background Image Slider */}
      <div style={{
        ...styles.imageTrack,
        transform: `translateX(-${currentIndex * 100}%)`
      }}>
        {slides.map((slide, index) => (
          <div key={index} style={styles.slideFrame}>
            <img src={slide.img} alt={`Slide ${index}`} style={styles.heroImage} />
            <div style={styles.overlay}></div>
          </div>
        ))}
      </div>
      
      {/* 2. Text Overlay (Synced to Index) */}
      {/* The key={currentIndex} is vital: it makes the div "re-appear" so the animation plays again */}
      <div key={currentIndex} style={styles.heroContent} className="hero-content animate-left">
        <h1 style={styles.heroTitle}>
          {slides[currentIndex].title} <span style={styles.highlight}>{slides[currentIndex].highlight}</span>
        </h1>
        <p style={styles.heroSubtitle}>
          {slides[currentIndex].subtitle}
        </p>
        <div style={styles.buttonGroup} className="button-group">
          <NavLink to="/products">
            <button style={styles.btnPrimary} className="hero-btn-primary">
              Shop Now
            </button>
          </NavLink>
          <NavLink to="/aboutUs">
            <button style={styles.btnSecondary} className="hero-btn-secondary">
              Learn More
            </button>
          </NavLink>
        </div>
      </div>

      {/* 3. Slide Indicators (Optional dots) */}
      <div style={styles.dotContainer}>
        {slides.map((_, i) => (
          <div 
            key={i} 
            style={{
              ...styles.dot,
              backgroundColor: i === currentIndex ? "#007bff" : "rgba(255,255,255,0.5)",
              width: i === currentIndex ? "30px" : "10px"
            }}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  heroContainer: {
    position: "relative",
    width: "100%",
    height: "600px",
    overflow: "hidden",
    marginTop: "20px",
    background: "#000",
  },
  imageTrack: {
    display: "flex",
    width: "100%",
    height: "100%",
    transition: "transform 1.2s cubic-bezier(0.65, 0, 0.35, 1)", // Smooth sliding effect
  },
  slideFrame: {
    minWidth: "100%",
    height: "100%",
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)",
  },
  heroContent: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    height: "100%",
    padding: "0 80px",
    maxWidth: "800px",
    color: "#fff",
  },
  heroTitle: {
    fontFamily: "'Exo 2', sans-serif",
    fontSize: "52px",
    fontWeight: "900",
    marginBottom: "20px",
    lineHeight: 1.1,
  },
  highlight: {
    color: "#007bff",
  },
  heroSubtitle: {
    fontFamily: "'Exo 2', sans-serif",
    fontSize: "18px",
    color: "#e0e0e0",
    marginBottom: "30px",
    lineHeight: 1.6,
    maxWidth: "500px",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
  },
  btnPrimary: {
    padding: "15px 35px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "700",
    textTransform: "uppercase",
    transition: "all 0.3s ease",
  },
  btnSecondary: {
    padding: "15px 35px",
    backgroundColor: "transparent",
    color: "white",
    border: "2px solid white",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "700",
    textTransform: "uppercase",
    transition: "all 0.3s ease",
  },
  dotContainer: {
    position: "absolute",
    bottom: "30px",
    left: "80px",
    display: "flex",
    gap: "10px",
    zIndex: 20,
  },
  dot: {
    height: "5px",
    borderRadius: "10px",
    transition: "all 0.5s ease",
  }
};

export default Hero;
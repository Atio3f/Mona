import React, { useState } from "react";
import "../css/MonumentCard.css";

const MonumentCard = ({ monument, onClick }) => {
  const userRating = monument.user_rating || 0;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Simulated image array for carousel
  const images = [
    monument.image_url || "https://via.placeholder.com/250",
    "https://via.placeholder.com/250/111",
    "https://via.placeholder.com/250/222"
  ];

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="monument-card" onClick={onClick}>
      {/* Image Carousel */}
      <div className="monument-image-container">
        <img
          src={images[currentImageIndex]}
          alt={monument.name}
          className="monument-image"
        />
        <div className="carousel-controls">
          <button className="carousel-button left" onClick={handlePreviousImage}>
            ←
          </button>
          <button className="carousel-button right" onClick={handleNextImage}>
            →
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="actions">
        <button className="icon-button">❤️</button>
        <button className="icon-button">➕</button>
      </div>

      {/* Monument Details */}
      <div className="monument-details">
        <div className="monument-info">
          <h3 className="monument-name">{monument.name}</h3>
          <div className="rating">
            <span className="star">⭐</span>
            <span>{userRating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonumentCard;

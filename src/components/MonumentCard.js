import React, { useState } from "react";
import "../css/MonumentCard.css";

const MonumentCard = ({ monument }) => {
  const userRating = monument.user_rating || 0;

  return (
    <div className="monument-card">
      {/* Image Section */}
      <div className="monument-image-container">
        <img
          src="../images/Chateau-de-Versailles.jpg"
          alt={monument.name}
          className="monument-image"
        />
        <div className="badge">événement</div>
      </div>

      {/* Action Buttons */}
      <div className="actions">
        <button className="icon-button">📤</button>
        <button className="icon-button">➕</button>
        <button className="icon-button">❤️</button>
      </div>

      {/* Footer Section */}
      <div className="monument-footer">
        <span className="monument-name">{monument.name || "Fort de la Bastille"}</span>
        <div className="rating">
          <span className="star">⭐</span>
          <span>{userRating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};

export default MonumentCard;

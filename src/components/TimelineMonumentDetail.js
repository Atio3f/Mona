import React from "react";
import "../css/TimelineMonumentDetail.css";

const TimelineMonumentDetail = ({ monument }) => {
  return (
    <div className="timeline-monument-card">
      <div className="image-container">
        <img
          src={monument.image_url}
          alt={monument.name}
          className="monument-image"
        />
        <div className="controls">
          <button className="control-button">◀</button>
          <button className="control-button">▶</button>
        </div>
      </div>
      <div className="details-container">
        <h2 className="monument-title">{monument.name}</h2>
        <div className="address">📍 {monument.address}</div>
        <div className="tags">
          <span className="tag upcoming">À venir</span>
          {monument.preferred_event_types.split(", ").map((tag, index) => (
            <span key={index} className="tag event-tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="hours">⏰ Ouvert 8h - 23h</div>
        <div className="rating">
          {"★".repeat(Math.floor(monument.user_rating))}{" "}
          {"☆".repeat(5 - Math.floor(monument.user_rating))}
          <span className="rating-text">({monument.user_rating})</span>
        </div>
        <div className="description">
          {monument.historical_description}
          <span className="see-more">voir plus...</span>
        </div>
        <button className="reserve-button">Réserver une visite</button>
      </div>
    </div>
  );
};

export default TimelineMonumentDetail;

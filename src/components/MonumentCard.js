import React from "react";
import "../css/MonumentCard.css";

const MonumentCard = ({ monument, onClick }) => {
    const userRating = monument.user_rating || 0;

    return (
        <div className="monument-card" onClick={onClick}>
            <div className="monument-image-container">
                <img
                    src={monument.image_url || "https://via.placeholder.com/250"}
                    alt={monument.name}
                    className="monument-image"
                />
                <div className="event-tag">Événement</div>
            </div>
            <div className="monument-details">
                <h3>{monument.name}</h3>
                <div className="rating">
                    <span className="star">⭐</span>
                    <span>{userRating.toFixed(1)}</span>
                </div>
                <div className="actions">
                    <button className="icon-button">🛒</button>
                    <button className="icon-button">➕</button>
                    <button className="icon-button">❤️</button>
                </div>
            </div>
        </div>
    );
};

export default MonumentCard;

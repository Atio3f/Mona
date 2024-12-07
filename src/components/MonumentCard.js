import React from "react";
import "../css/MonumentCard.css";
import { useNavigate } from "react-router-dom";

const MonumentCard = ({ monument, onClick }) => {
    const navigate = useNavigate();
    const userRating = monument.user_rating || 0;

    return (
        <div className="monument-card" onClick={onClick}>
            {/* Image Section */}
            <div className="monument-image-container">
                <img
                    src="/images/Chateau-de-Versailles.jpg"
                    alt={monument.name}
                    className="monument-image"
                />
                <div className="badge">événement</div>
            </div>

            {/* Action Buttons */}
            <div className="actions">
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation(); // Empêche le clic d'activer onClick
                        console.log("Partager l'événement");
                    }}
                >
                    📤
                </button>
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Ajouter à la liste des favoris");
                    }}
                >
                    ➕
                </button>
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Favori marqué");
                    }}
                >
                    ❤️
                </button>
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

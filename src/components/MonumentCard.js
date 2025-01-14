import React, { useEffect, useRef } from "react";
import "../css/MonumentCard.css";
import { useNavigate } from "react-router-dom";

const MonumentCard = ({ monument, onClick }) => {
    const navigate = useNavigate();
    const userRating = monument.user_rating || 0;

    const cardRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        const image = imageRef.current;

        if (card && image) {
            setTimeout(() => {
                
                card.classList.remove("loading");
                image.src = "../images/Chateau-de-Versailles.jpg";
            }, Math.floor(Math.random()*700));
        }
    }, []);

    return (
        <div className="monument-card loading" onClick={onClick} ref={cardRef}>
            {/* Image Section */}
            <div className="monument-image-container">
                <img
                    src=""
                    alt={monument.name}
                    className="monument-image"
                    ref={imageRef}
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
                    <span className="star">❤️</span>
                    <span>{userRating}</span>
                </div>
            </div>
        </div>

    );

};

export default MonumentCard;
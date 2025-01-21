import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/event.css";

const EvenementCard = ({ event, user }) => {
    const navigate = useNavigate();

    if (!user || !event) return null;

    return (
        <div className="event">
            <span>{user.nom} organise</span>
            <strong>{event.titre}</strong>

            <div className="description">
                <span className="description-title"> Description </span>
                <p className="actual-description">{event.description}</p>
            </div>

            <div className="actions">
                <button
                    className="icon-button"
                    onClick={(e) => {
                        // add to basket
                    }}
                >
                    🛒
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
        </div>
    );
};

export default EvenementCard;

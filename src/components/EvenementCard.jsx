import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/event.css";

const EvenementCard = ({ event, user }) => {
    const navigate = useNavigate();

    if (!user || !event) return null;

    return (
        <div className="event">
            <span>{user.nom} organise</span>
            <strong>{event.title}</strong>
            <div className="creator">
                <img
                    src={user.profile_picture}
                    alt={user.nom}
                    className="creator-pp"
                />
                <p className="creator-name">{user.nom}</p>
            </div>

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
        </div>
    );
};

export default EvenementCard;

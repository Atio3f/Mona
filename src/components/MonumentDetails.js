import React from "react";
import "../css/MonumentDetails.css";
import { GiPositionMarker } from "react-icons/gi";

const MonumentDetails = ({ monument, onBack }) => {
    if (!monument) {
        return <p>Chargement des données...</p>;
    }

    const eventTypes = monument.preferred_event_types
        ? monument.preferred_event_types.split(", ")
        : [];

    return (
        <div className="monument-details">
            <div className="details-header">
                {/* Bouton retour */}
                <button className="back-button" onClick={onBack}>
                    ←
                </button>
                {/* Section des images */}
                <div className="images-section">
                    <img
                        src={monument.image_url || "https://via.placeholder.com/300"}
                        alt="Monument"
                        className="main-image"
                    />
                    {[...Array(4)].map((_, index) => (
                        <img
                            key={index}
                            src={monument.image_url || "https://via.placeholder.com/100"}
                            alt={`Thumbnail ${index + 1}`}
                            className="thumbnail"
                        />
                    ))}
                </div>
            </div>

            {/* Barre de séparation */}
            <hr className="divider" />

            {/* Section des détails et description */}
            <div className="details-description">
                <div className="left-column">
                    <h1 className="monument-title">{monument.name || "Nom du monument"}</h1>
                    <p className="monument-address">
                        <GiPositionMarker /> {monument.address || "Adresse inconnue"}
                    </p>
                    <div className="ratings">⭐ {monument.user_rating || "N/A"}</div>
                    <div className="schedule">
                        🕒 {monument.maintenance_schedule || "Horaires non disponibles"}
                    </div>

                    {/* Section des types d'événements */}
                    <div className="event-section">
                        <span className="event-label">🎟 Événements :</span>
                        <div className="event-tags-container">
                            {eventTypes.map((type, index) => (
                                <span key={index} className={`event-tag event-tag-${index}`}>
                  {type}
                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="right-column">
                    <h2>Description</h2>
                    <p>{monument.historical_description || "Description non disponible."}</p>
                </div>
            </div>
        </div>
    );
};

export default MonumentDetails;

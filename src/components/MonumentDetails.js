import React from "react";
import "../css/MonumentDetails.css";
import { GiPositionMarker } from "react-icons/gi";


const MonumentDetails = ({ monument, onBack }) => {
    return (
        <div className="monument-details">
            {/* Bouton retour */}
            <button className="back-button" onClick={onBack}>
                ←
            </button>

            <div className="details-content">
                <div className="left-column">
                    <img
                        src={monument.image_url || "https://via.placeholder.com/250"}
                        alt={monument.name}
                        className="main-image"
                    />
                </div>

                <div className="right-column">
                    <h1 className="monument-title">{monument.name}</h1>
                    <p className="monument-address"> <GiPositionMarker></GiPositionMarker> {monument.address}</p>

                    {/* Section des types d'événements */}
                    <div className="event-section">
                        <span className="event-label">🎟 Événements :</span>
                        <div className="event-tags-container">
                            {monument.preferred_event_types.split(", ").map((tag, index) => (
                                <span key={index} className="event-tag2">
        {tag}
      </span>
                            ))}
                        </div>
                    </div>


                    <div className="ratings-and-schedule">
                        <span className="rating">⭐ {monument.user_rating.toFixed(1)}</span>
                        <span className="schedule">🕒 {monument.maintenance_schedule}</span>
                    </div>
                    <div className="schedule-section">
                        <div className="schedule-content">
                            <span className="status-indicator"></span>
                            <span className="open-text">Ouvert 8h - 23h</span>
                            <span className="open-today">Ouvert aujourd'hui</span>
                        </div>
                    </div>


                    <div className="action-buttons">
                        <button className="event-button">Voir les événements</button>
                        <button className="visit-button">Réserver une visite</button>
                    </div>
                </div>
            </div>

            <div className="description-section">
                {/* Barre horizontale */}
                <hr className="divider"/>

                <h2>Description</h2>
                <p>{monument.historical_description}</p>
            </div>


        </div>
    );
};

export default MonumentDetails;

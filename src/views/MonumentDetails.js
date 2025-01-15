import React from "react";
import "../css/MonumentDetails.css";
import { GiPositionMarker } from "react-icons/gi";
import { IoIosStar } from "react-icons/io";

const MonumentDetails = ({ monument, onBack }) => {
  if (!monument) {
    return <p>Chargement des données...</p>;
  }

  const eventTypes = monument.preferred_event_types
    ? monument.preferred_event_types.split(", ")
    : [];

  const style = { color: "#FFD700" };

const handleBookEvent = () => {
    window.location.href = `/achat?reference=${monument.reference}`;
};

return (
    <div className="monument-details">
        <div className="details-header">
            {/* Bouton retour */}
            <button className="back-button" onClick={onBack}>
                ←
            </button>
            {/* Section des images */}
            <div className="images-section">
                <div className="main-image-container">
                    <img
                        src="/images/Chateau-de-Versailles.jpg"
                        alt="Monument"
                        className="main-image"
                    />
                </div>
                <div className="thumbnails-container">
                    {[...Array(4)].map((_, index) => (
                        <img
                            key={index}
                            src="/images/Chateau-de-Versailles.jpg"
                            alt={`Thumbnail ${index + 1}`}
                            className="thumbnail"
                        />
                    ))}
                </div>
            </div>
        </div>

        {/* Barre de séparation */}
        <hr className="divider" />
        <div className="details-description">
            <div className="left-column">
                <div className="monument-header">
                    <h1 className="monument-title">{monument.name}</h1>
                    <div className="ratings">
                        <IoIosStar className="" /> {monument.note}
                    </div>
                </div>
                <p className="monument-address">
                    <GiPositionMarker /> {monument.adresse}
                </p>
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

                {/* Ajout des horaires */}
                <div className="opening-hours">
                    <span className="hours-label">🕒 Horaires : </span>
                    <span className="status-dot"></span>
                    <span className="hours-text">{monument.horaires}</span>
                </div>
                <div className="monument-button-container">
                    <button className="book-event-button" onClick={handleBookEvent}>
                        Réserver
                    </button>
                </div>
            </div>
            <div className="right-column">
                <h2>Description</h2>
                <p>
                    {monument.historical_description || "Description non disponible."}
                </p>
            </div>
        </div>
    </div>
);
};

export default MonumentDetails;

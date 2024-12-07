import React, { useEffect, useState } from "react";
import "../css/MonumentDetails.css";
import { useParams } from "react-router-dom";
import { GiPositionMarker } from "react-icons/gi";
import monuments from "../data/monuments.json";

const MonumentDetails = () => {
    const { id } = useParams(); // Récupère l'ID depuis l'URL
    const [monument, setMonument] = useState(null);

    useEffect(() => {
        const foundMonument = monuments.find((m) => m.id === parseInt(id, 10));
        setMonument(foundMonument);
    }, [id]);

    if (!monument) {
        return <p>Chargement des détails...</p>;
    }

    return (
        <div className="monument-details">
            {/* Bouton retour */}
            <button className="back-button" onClick={() => window.history.back()}>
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
                    <p className="monument-address">
                        <GiPositionMarker /> {monument.address}
                    </p>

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
                </div>
            </div>

            <div className="description-section">
                <hr className="divider" />
                <h2>Description</h2>
                <p>{monument.historical_description}</p>
            </div>
        </div>
    );
};

export default MonumentDetails;

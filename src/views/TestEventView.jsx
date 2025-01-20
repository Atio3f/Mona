import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Import useParams
import "../css/MonumentDetails.css";  // Assuming the same styles can be applied
import { GiPositionMarker } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import EvenementDetail from "../models/EvenementDetail"; // Import EvenementDetail class

const TestEventView = ({ onBack }) => {
  const { evenementId } = useParams(); // Get evenementId from URL params
  const [evenement, setEvenement] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvenementDetails = async () => {
      try {
        const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);
        setEvenement(eventDetail);
      } catch (err) {
        setError(err.message);
      }
    };

    if (evenementId) {
      fetchEvenementDetails();
    }
  }, [evenementId]);

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  if (!evenement) {
    return <p>Chargement des données...</p>;
  }

  const eventTypes = evenement.type_evenement ? evenement.type_evenement.split(", ") : [];

  const handleBookEvent = () => {
    window.location.href = `/achat?reference=${evenement.id}`;
  };

  return (
    <div className="monument-details">
      <div className="details-header">
        {/* Retour */}
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        {/* Section des images */}
        <div className="images-section">
          <div className="main-image-container">
            <img
              src="./images/placeholder-image.webp"
              alt="Événement"
              className="main-image"
            />
          </div>
          <div className="thumbnails-container">
            {[...Array(4)].map((_, index) => (
              <img
                key={index}
                src="./images/placeholder-image.webp"
                alt={`Thumbnail ${index + 1}`}
                className="thumbnail"
              />
            ))}
          </div>
        </div>
      </div>

      <hr className="divider" />
      <div className="details-description">
        <div className="left-column">
          <div className="monument-header">
            <h1 className="monument-title">{evenement.titre}</h1>
            <div className="ratings">
              <FaHeart className="like" /> {evenement.note}
            </div>
          </div>
          <p className="monument-address">
            <GiPositionMarker /> {evenement.adresse || "Adresse non spécifiée"}
          </p>
          <div className="event-section">
            <span className="event-label">🎟 Types d'événements :</span>
            <div className="event-tags-container">
              {eventTypes.map((type, index) => (
                <span key={index} className={`event-tag event-tag-${index}`}>
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="opening-hours">
            <span className="hours-label">🕒 Horaires :</span>
            <span className="status-dot"></span>
            <span className="hours-text">{evenement.heure}</span>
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
            {evenement.description || "Description non disponible."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestEventView;

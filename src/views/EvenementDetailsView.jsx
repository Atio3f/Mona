import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Import useParams
import "../css/EvenementDetails.css";  // Assuming the same styles can be applied
import { GiPositionMarker } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import EvenementDetail from "../models/EvenementDetail"; // Import EvenementDetail class

const EvenementDetailsView = ({ onBack }) => {
  const {evenementId} = useParams();  // Simulate evenementId to be 12 directly
  const [evenement, setEvenement] = useState(null);
  const [error, setError] = useState(null);

  // useEffect(() => {
  //   const fetchEvenementDetails = async () => {
  //     try {
  //       const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);
  //       setEvenement(eventDetail);
  //     } catch (err) {
  //       setError(err.message);
  //     }
  //   };
    useEffect(() => {
        const fetchEvenementDetails = async () => {
          // Mock the fetch method for testing
          EvenementDetail.fetchByEvenementId = async (evenementId) => {
            const mockEvent = {
              id: evenementId,
              titre: "Événement Test",
              description: "C'est un événement de test pour simuler un affichage.",
              adresse: "123 Rue Exemple, Paris",
              type_evenement: "Concert, Exposition",
              heure: "18:00 - 22:00",
              note: 4.5,
            };
            return new EvenementDetail(mockEvent);
          };
      
          try {
            const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);
            setEvenement(eventDetail);
          } catch (err) {
            setError(err.message);
          }
        };
    fetchEvenementDetails();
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
    <div className="evenement-details">
      <div className="evenement-details-header">
        {/* Retour */}
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        {/* Section des images */}
        <div className="evenement-images-section">
          <div className="evenement-main-image-container">
            <img
              src="../../public/images/placeholder-image.webp"
              alt="Événement"
              className="evenement-main-image"
            />
          </div>
          <div className="evenement-thumbnails-container">
            {[...Array(4)].map((_, index) => (
              <img
                key={index}
                src="../../public/images/placeholder-image.webp"
                alt={`Thumbnail ${index + 1}`}
                className="evenement-thumbnail"
              />
            ))}
          </div>
        </div>
      </div>

      <hr className="evenement-divider" />
      <div className="evenement-details-description">
        <div className="evenement-left-column">
          <div className="evenement-header">
            <h1 className="evenement-title">{evenement.titre}</h1>
            <div className="evenement-ratings">
              <FaHeart className="evenement-like" /> {evenement.note}
            </div>
          </div>
          <p className="evenement-address">
            <GiPositionMarker /> {evenement.adresse || "Adresse non spécifiée"}
          </p>
          <div className="evenement-section">
            <span className="evenement-label">🎟 Types d'événements :</span>
            <div className="evenement-tags-container">
              {eventTypes.map((type, index) => (
                <span key={index} className={`evenement-tag evenement-tag-${index}`}>
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="evenement-opening-hours">
            <span className="evenement-hours-label">🕒 Horaires :</span>
            <span className="evenement-status-dot"></span>
            <span className="evenement-hours-text">{evenement.heure}</span>
          </div>
          <div className="evenement-button-container">
            <button className="evenement-book-event-button" onClick={handleBookEvent}>
              Réserver
            </button>
          </div>
        </div>
        <div className="evenement-right-column">
          <h2>Description</h2>
          <p>
            {evenement.description || "Description non disponible."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EvenementDetailsView;

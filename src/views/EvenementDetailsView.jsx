import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom"; // Import useParams
import "../css/EvenementDetails.css";  // Assuming the same styles can be applied
import { GiPositionMarker } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import EvenementDetail from "../models/EvenementDetail"; // Import EvenementDetail class
import CONFIG from "../config/config";

import { Monument } from "../models/MonumentAndDetails";
import { AuthContext } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "../components/ParcheminPopup";

const EvenementDetailsView = ({ onBack }) => {
  const { evenementId } = useParams();  // Simulate evenementId to be 12 directly
  const [evenement, setEvenement] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = () => {
    navigate("/login");
  };

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const handleOpenPopup = () => setIsPopupOpen(true);
  const handleClosePopup = () => setIsPopupOpen(false);

  useEffect(() => {
    const fetchEvenementDetails = async () => {
      try {
        // Récupérer les détails de l'événement
        const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);

        // Récupérer les détails des monuments
        const response = await fetch(`${CONFIG.BASE_URL}monuments_details`);
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des détails des monuments.");
        }
        const monumentDetailsData = await response.json();

        // Trouver le monument associé et récupérer son adresse (texte)
        const monumentDetail = monumentDetailsData.find(
          (md) => md.monument_id === eventDetail.monument_id
        );
        const adresse = monumentDetail?.adresse || "Adresse non disponible";

        // Ajouter l'adresse (texte) à l'objet événement
        setEvenement({ ...eventDetail, adresse });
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

  const handleBookEvent = async () => {
    if(sessionStorage.getItem("user")) {
      try {
        const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/api.php/panier/insert", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_evenement: this.id_evenement,
            id_monument: this.id_monument,
            nb_tickets: 1,
          }),
        });
      if (response.ok) {
        alert("Données insérées avec succès !");
      } else {
        alert("Erreur : ");
      }
    } catch (error) {
      console.error("Error during insertion:", error);
    }
      window.location.href = `/cart?reference=${evenement.id}`;
  }
    else {
      handleOpenPopup();
    }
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

      {/* Popup when "Veuillez vous connecter" is clicked */}
      {isPopupOpen && (
        <ParcheminPopup
          isOpen={isPopupOpen}
          title="Veuillez Vous connecter."
          content={
            <div>
              <p>Vous devez être connecté afin de faire une réservation</p>
              <div className="popup-buttons">
                <button className="confirm-button" onClick={login}>
                  Oui
                </button>
                <button
                  className="cancel-button"
                  onClick={handleClosePopup}
                >
                  Non
                </button>
              </div>
            </div>
          }
          onClose={handleClosePopup}
        />
      )}
    </div>
  );
};

export default EvenementDetailsView;

import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import "../css/EvenementDetails.css";
import { GiPositionMarker } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";
import EvenementDetail from "../models/EvenementDetail";
import CONFIG from "../config/config";
import { AuthContext } from "../components/AuthContext";  // Import AuthContext
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "../components/ParcheminPopup";
import Panier from "../models/Panier";
import Monument from "../models/Monument";
import placeholder from "../images/placeholder-image.webp";
import { nav } from "framer-motion/client";

const EvenementDetailsView = ({ onBack }) => {
  const { evenementId } = useParams(); // Récupérer l'événementId depuis l'URL
  const [evenement, setEvenement] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = () => {
    navigate("/login");
  };

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const handleOpenPopup = () => setIsPopupOpen(true);
  const handleClosePopup = () => setIsPopupOpen(false);

  const { user } = useContext(AuthContext);  // Get user from context

  useEffect(() => {
    const fetchEvenementDetails = async () => {
      try {
        console.log(`Fetching details for evenementId: ${evenementId}`);
        const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);

        // Log the eventDetail object to see what's returned
        console.log('Event details response:', eventDetail);

        // Check if the event details are not valid
        if (!eventDetail || !eventDetail.id_monument) {
          throw new Error("Event details or monument ID is missing.");
        }

        const monumentId = eventDetail.id_monument;
        const adresseData = await Monument.fetchAdresseById(monumentId);

        // Log monument address data for debugging
        console.log('Adresse Data:', adresseData);

        if (!adresseData || adresseData.length === 0) {
          throw new Error("Adresse du monument non disponible.");
        }

        const adresse = adresseData[0] || "Adresse non disponible";
        setEvenement({ ...eventDetail, adresse });
      } catch (err) {
        setError(err.message);
        console.error("Erreur lors de la récupération des détails de l'événement :", err);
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
  const retourenarriere = () => {
    navigate("/event");
  };
  const handleBookEvent = async () => {
    if (user) {  // Ensure user is logged in
      try {
        // Construire l'objet panierData à partir des données dynamiques
        const panierData = {
          id_evenement: evenement.id,
          id_monument: evenement.id_monument,
          id_utilisateur: user.id, // ID de l'utilisateur depuis AuthContext
          nb_tickets: 1,
          paye: 'false',
        };
        console.log(panierData);
        // Appel de la méthode insertPanier
        const successMessage = await Panier.insertPanier(panierData);

        console.log(successMessage); // Afficher le message de succès retourné
        window.location.href = `/cart?reference=${panierData.id_evenement}`;
      } catch (error) {
        console.error("Erreur lors de l'ajout au panier :", error);
        // alert("Erreur : " + (error.message || "Une erreur est survenue."));
      }
    } else {
      handleOpenPopup();  // Open the login popup if not logged in
    }
  };

  return (
    <div className="evenement-details">
      <div className="evenement-details-header">
        <button className="back-button" onClick={retourenarriere}>
          ←
        </button>
        <div className="evenement-images-section">
          <div className="evenement-main-image-container">
            <img
              src={placeholder}
              alt="Événement"
              className="evenement-main-image"
            />
          </div>
          <div className="evenement-thumbnails-container">
            {[...Array(4)].map((_, index) => (
              <img
                key={index}
                src={placeholder}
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
              {evenement.type && evenement.type.length > 0 ? (
                evenement.type.split(", ").map((type, index) => (
                  <span key={index} className={`evenement-tag evenement-tag-${index}`}>
                    {type}
                  </span>
                ))
              ) : (
                <p>Aucun type disponible.</p>
              )}
            </div>
          </div>

          <div className="evenement-date-event">
              <span className="evenement-date-label">📅 Date : </span>
              <span className="evenement-date-text">{evenement.date_debut}</span>
          </div>

          <div className="evenement-opening-hours">
            <span className="evenement-hours-label">🕒 Horaires :</span>
            <span className="evenement-status-dot"></span>
            <span className="evenement-hours-text">{evenement.heure_debut + " -> " + evenement.heure_fin}</span>
          </div>
          <div className="evenement-button-container">
            <button className="evenement-book-event-button" onClick={handleBookEvent}>
              Réserver
            </button>
          </div>
        </div>
        <div className="evenement-right-column">
          <h2>Description</h2>
          <p>{evenement.description || "Description non disponible."}</p>
        </div>
      </div>

      {isPopupOpen && (
        <ParcheminPopup
          isOpen={isPopupOpen}
          title="Veuillez Vous connecter."
          content={
            <div>
              <p>Vous devez être connecté afin de faire une réservation</p>
              <div className="popup-buttons">
                <button className="confirm-button" onClick={login}>
                  Se connecter
                </button>
                <button className="cancel-button" onClick={handleClosePopup}>
                  Annuler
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

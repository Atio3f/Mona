import React, { useState, useEffect } from "react";
import NegotiationEventBox from "../components/NegociationEventBox";
import "../css/Negociation.css";
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";
import Negociation from "../models/Negociation";
import Evenement from "../models/Evenement";

const NegotiationEventView = () => {
  const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
  const [eventId, setEventId] = useState(-1);
  const [evenement, setEvent] = useState(null); // Stocke les négociations
  const [negociations, setNego] = useState([]); // Stocke les négociations
  
  useEffect(() => {
    // Récupérer l'utilisateur connecté depuis le sessionStorage
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
      setCurrentUser(user);
    }

    // Récupérer l'eventId depuis le sessionStorage
    const eventId = JSON.parse(sessionStorage.getItem("eventId"));
    if (eventId) {
      setEventId(eventId);
    }
    //console.log(eventId);
    // Récupérer les négociations associées à l'eventId + les données de l'évent
    const fetchData = async () => {
      if (eventId !== -1) { // Vérifie que l'eventId est valide
        try {
          const data = await Negociation.getNegociationsForEvent(eventId);
          setNego(data); // Met à jour l'état avec les négociations récupérées
          const dataEvent = await Evenement.fetchByUserId(eventId);
          console.log(dataEvent);
          setEvent();
        } catch (error) {
          //console.error("Erreur lors de la récupération des négociations :", error);
          setNego([]); // Définit un tableau vide en cas d'erreur
        }
      }
    };

    fetchData();
  }, [eventId]); // Dépendance sur eventId

  const openChangeEvent = (event) => {
    console.log("ACCES openChangeEvent");
  };

  const handleBack = () => {};

  return (
    <div>
      <Link to="/home" className="logo-container" onClick={handleBack}>
        <img src={logo} alt="Logo du projet" className="project-logo" />
        <img src={texte} alt="Mona" className="app-title" />
      </Link>
      <h2>Echanges avec Prestataire62 pour {evenement?.title} le 12 janvier 2025</h2>
      <div className="espaceNegotiation">
        {/* Vérifie que les négociations sont un tableau avant d'utiliser map */}
        {Array.isArray(negociations) && negociations.length > 0 ? (
          negociations.map((nego, index) => (
            <NegotiationEventBox
              key={index} // Utilisez une clé unique, idéalement `nego.id` s'il existe.
              username={currentUser ? currentUser.name : ""}
              openEditChange={openChangeEvent}
              opponentProposal={5} // Remplacez `5` par une propriété pertinente si nécessaire
              negociationInfos={nego}
            />
          ))
          
        ) : (
          <p>Aucune négociation trouvée.</p>
        )}
      </div>
      <NegotiationEventBox
              username={currentUser ? currentUser.name : ""}
              openEditChange={openChangeEvent}
            />
    </div>
  );
};

export default NegotiationEventView;

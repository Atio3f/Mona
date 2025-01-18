import React, { useState } from "react";
import PropTypes from "prop-types";
import { FaCog } from "react-icons/fa";
import "../css/MonumentListItem.css";
import PopupForm from "./pop-up/PopupForm";

const MonumentListItem = ({ monument, details, isActive, onSelect }) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [formData, setFormData] = useState({}); // Initialisez `formData` avec un objet vide
    const predefinedResources = [
        "Éclairage",
        "Sonorisation",
        "Chapiteau",
        "Vidéo-Projection",
        "Scène",
        "Podium",
        "Décoration",
        "Mobilier",
        "Électricité",
        "Chauffage",
        "Climatisation",
        "Infographie",
        "Photographie",
        "Transport",
        "Sécurité",
        "Catering",
        "Signalétique",
        "Accès Internet",
        "Équipements Audiovisuels",
        "Animateurs/Présentateurs",
        "Installation et Démontage",
    ]; // Liste de ressources prédéfinies

    return (
        <>
            <li
                onClick={onSelect}
                className={`monument-item ${isActive ? "active" : ""}`}
            >
                <div className="monument-header">
                    <ul className="monument-details">
                        <li><strong>Nom :</strong> {monument.nom}</li>
                        <li><strong>Commune :</strong> {monument.commune}</li>
                        <li><strong>Type :</strong> {monument.type || "N/A"}</li>
                        <li><strong>Description :</strong> {monument.description || "Aucune description"}</li>
                        <li><strong>Latitude :</strong> {monument.latitude}</li>
                        <li><strong>Longitude :</strong> {monument.longitude}</li>
                    </ul>
                    <FaCog
                        className="settings-icon-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsPopupOpen(true);
                        }}
                    />
                </div>
            </li>

            {isPopupOpen && (
                <PopupForm
                    onClose={() => setIsPopupOpen(false)}
                    formData={formData}
                    setFormData={setFormData}
                    predefinedResources={predefinedResources}
                    monumentId={monument.id}
                    monumentDetails={details}
                />
            )}
        </>
    );
};

MonumentListItem.propTypes = {
    monument: PropTypes.object.isRequired,
    details: PropTypes.object.isRequired,
    isActive: PropTypes.bool,
    onSelect: PropTypes.func.isRequired,
};

export default MonumentListItem;

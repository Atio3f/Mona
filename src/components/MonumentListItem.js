import React from "react";
import PropTypes from "prop-types";
import "../css/MonumentListItem.css"; // Ajoutez un fichier CSS spécifique si nécessaire

const MonumentListItem = ({ monument, isActive, onSelect }) => {
    if (!monument) return null;

    return (
        <li
            onClick={onSelect}
            className={`monument-item ${isActive ? "active" : ""}`}
        >
            <ul className="monument-details">
                <li><strong>Nom :</strong> {monument.name}</li>
                <li><strong>Commune :</strong> {monument.commune}</li>
                <li><strong>Type :</strong> {monument.type || "N/A"}</li>
                <li><strong>Description :</strong> {monument.description || "Aucune description"}</li>
                <li><strong>Date de création :</strong> {monument.creationDate || "Inconnue"}</li>
                <li><strong>Propriétaire :</strong> {monument.owner || "Non spécifié"}</li>
                <li><strong>Latitude :</strong> {monument.latitude}</li>
                <li><strong>Longitude :</strong> {monument.longitude}</li>
            </ul>
        </li>
    );
};

MonumentListItem.propTypes = {
    monument: PropTypes.object.isRequired,
    isActive: PropTypes.bool,
    onSelect: PropTypes.func.isRequired,
};

export default MonumentListItem;

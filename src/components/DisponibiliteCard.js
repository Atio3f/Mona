import React from "react";
import PropTypes from "prop-types";
import "../css/DisponibiliteCard.css";

const DisponibiliteCard = ({ disponibilite }) => {
    return (
        <div className="disponibilite-card">
            <h4>Disponibilité</h4>
            <p>
                <strong>Début :</strong> {disponibilite.date_debut}
            </p>
            <p>
                <strong>Fin :</strong> {disponibilite.date_fin}
            </p>
        </div>
    );
};

DisponibiliteCard.propTypes = {
    disponibilite: PropTypes.shape({
        date_debut: PropTypes.string.isRequired,
        date_fin: PropTypes.string.isRequired,
    }).isRequired,
};

export default DisponibiliteCard;

import React from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css"; // Ajoutez les styles spécifiques pour ce composant

const PopupForm = ({ title, children, onClose, onSave }) => {
    return (
        <div className="popup-form">
            <div className="popup-form-content">
                <h3>{title}</h3>
                <div className="popup-form-body">{children}</div>
                <div className="popup-form-actions">
                    <button onClick={onClose} className="btn-cancel">
                        Annuler
                    </button>
                    <button onClick={onSave} className="btn-save">
                        Enregistrer
                    </button>
                </div>
            </div>
        </div>
    );
};

PopupForm.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default PopupForm;

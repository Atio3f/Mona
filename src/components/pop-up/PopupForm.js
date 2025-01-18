import React, { useState } from "react";
import PropTypes from "prop-types";
import "../../css/PopupFormMonument.css";

const PopupForm = ({
                       onClose,
                       formData,
                       setFormData,
                       predefinedResources,
                       monumentId,
                       monumentDetails = {} // Valeur par défaut
                   }) => {
    const [activeFieldIndex, setActiveFieldIndex] = useState(0);

    const renderField = (key, value) => {
        return (
            <label key={key}>
                {key.replace(/_/g, " ").toUpperCase()} :
                <input
                    type={typeof value === "number" ? "number" : "text"}
                    name={key}
                    defaultValue={value || ""}
                />
            </label>
        );
    };
    console.log(monumentDetails);
    const keys = Object.keys(monumentDetails);

    return (
        <div className="popup-form">
            <h3>Modifier les détails du monument</h3>
            {keys.length > 0 ? (
                keys.map((key) => renderField(key, monumentDetails[key]))
            ) : (
                <p>Aucun détail disponible pour ce monument.</p>
            )}
            <button onClick={onClose}>Annuler</button>
            <button>Enregistrer</button>
        </div>
    );
};

PopupForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    predefinedResources: PropTypes.array.isRequired,
    monumentId: PropTypes.number.isRequired,
    monumentDetails: PropTypes.object,
};

export default PopupForm;

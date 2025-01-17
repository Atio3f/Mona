import React, { useState } from "react";
import PropTypes from "prop-types";
import "../../css/CreateMonumentDetailsForm.css";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = [
        { key: "titre", label: "Titre de l'évènement", type: "text" },
        { key: "date_debut", label: "Date de début", type: "date" },
        { key: "date_fin", label: "Date de fin", type: "date" },
        { key: "heure de début", label: "Heure de début", type: "time" },
        { key: "heure de fin", label: "Heure de fin", type: "time" },
        { key: "type_evenement", label: "Type d'évènement", type: "text" },
        { key: "exterieur", label: "Activité extérieure?", type: "checkbox" },
        { key: "description", label: "Description", type: "text" },
        { key: "prix", label: "Prix", type: "number" },
        { key: "nb_places", label: "Nombre de places max", type: "number" },

        // Champs restants
    ];

    const [formData, setFormData] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentAttribute = attributes[currentIndex];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleNext = () => {
        if (currentIndex < attributes.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSave = () => {
        onSave(formData); // Envoi les données au parent
    };

    const renderField = () => {
        {currentAttribute.type === "select" ? (
            <select
                id="eventType"
                className="eventType"
                name="eventType"
                onChange={eventTypeChange}
            >
                <option value="aucun" hidden>
                    Choisissez un type d'évènement
                </option>
                <option value="EscapeGame">Escape Game</option>
                <option value="ChasseTresor">Chasse au Trésor</option>
                <option value="Theatre">Pièce de théâtre</option>
                <option value="Autre">Autre</option>
            </select>
        ) : (
            <input
                type={currentAttribute.type}
                name={currentAttribute.key}
                value={formData[currentAttribute.key] || ""}
                onChange={handleInputChange}
                {...(currentAttribute.type === "number" ? { min: 1 } : {})}
                required
            />
        )}
    };

    return (
        <div className="overlay">
            <div className="create-form-overlay">
                <div className="popup-form">
                    <div className="popup-form-content">
                        <h3>Ajouter un nouveau monument</h3>
                        <div className="field-container">
                            <label>{currentAttribute.label} :</label>
                            {renderField()}
                        </div>
                        <div className="navigation-buttons">
                            <button onClick={handlePrevious} disabled={currentIndex === 0}>
                                Précédent
                            </button>
                            {currentIndex < attributes.length - 1 ? (
                                <button onClick={handleNext}>Suivant</button>
                            ) : (
                                <button onClick={handleSave}>Enregistrer</button>
                            )}
                        </div>
                    </div>
                    <button className="close-button" onClick={onClose}>
                        X
                    </button>
                </div>
            </div>
        </div>
            );
            };

            CreateMonumentDetailsForm.propTypes = {
            onClose: PropTypes.func.isRequired,
            onSave: PropTypes.func.isRequired,
        };

            export default CreateMonumentDetailsForm;

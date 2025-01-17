    import React, { useState } from "react";
    import PropTypes from "prop-types";
    import "../../css/CreateMonumentDetailsForm.css";

    const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
        const attributes = [
            { key: "monument_id", label: "ID du Monument", type: "number" },
            { key: "utilisateur_id", label: "ID de l'Utilisateur", type: "number" },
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
            return (
                <input
                    type={currentAttribute.type}
                    name={currentAttribute.key}
                    value={formData[currentAttribute.key] || ""}
                    onChange={handleInputChange}
                />
            );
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

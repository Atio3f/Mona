import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import MonumentDisponibilite from "../../models/MonumentDisponibilite";
import MonumentDetail from "../../models/MonumentDetail";

const PopupForm = ({ onClose, formData, setFormData, predefinedResources, monumentId }) => {
    const [monumentDetails, setMonumentDetails] = useState(null);
    const [activeFieldIndex, setActiveFieldIndex] = useState(0); // Index du champ actif

    // Champs non atomiques avec choix standards
    const multipleChoiceFields = {
        materiel_disponible: ["Chaises", "Tables", "Équipement audio", "Équipement lumière", "Espace extérieur pour festival musical"],
        repartition_budget: ["70 pourcent pour artistes", "20 pourcent pour logistique", "10 pourcent pour marketing"],
        ressources_demandees: ["1 scène principale", "2 groupes électrogènes", "500 chaises", "300 m2 de tapis"],
        type_evenements_autorises: ["Concerts", "Spectacles", "Événements privés", "Festivals"],
        zones_accessibles: ["Esplanade centrale", "Salle intérieure", "Toit panoramique", "Jardins"],
    };

    useEffect(() => {
        const fetchMonumentDetails = async () => {
            try {
                const detailsData = await MonumentDetail.fetchByMonumentId(monumentId);
                setMonumentDetails(detailsData || null);
            } catch (error) {
                console.error("Erreur lors de la récupération des détails du monument :", error);
                setMonumentDetails(null);
            }
        };

        fetchMonumentDetails();
    }, [monumentId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleCheckboxChange = (field, option) => {
        const currentValues = String(formData[field] || "").split(",").map((val) => val.trim()); // Nettoyage des espaces
        const newValues = currentValues.includes(option)
            ? currentValues.filter((val) => val !== option)
            : [...currentValues, option];

        setFormData((prevData) => ({
            ...prevData,
            [field]: newValues.join(", "),
        }));
    };

    const renderField = (key, value) => {
        if (multipleChoiceFields[key]) {
            // Champs non atomiques avec choix multiples
            const currentValues = String(value || "").split(",").map((val) => val.trim()); // Nettoyage des espaces
            return (
                <div key={key}>
                    <label>{key.replace(/_/g, " ").toUpperCase()} :</label>
                    <div className="checkbox-group">
                        {multipleChoiceFields[key].map((option) => (
                            <label key={option}>
                                <input
                                    type="checkbox"
                                    checked={currentValues.includes(option)}
                                    onChange={() => handleCheckboxChange(key, option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            );
        } else {
            // Champs standard
            return (
                <label key={key}>
                    {key.replace(/_/g, " ").toUpperCase()} :
                    <input
                        type={typeof value === "number" ? "number" : "text"}
                        name={key}
                        value={formData[key] || value || ""}
                        onChange={handleInputChange}
                    />
                </label>
            );
        }
    };

    const keys = monumentDetails
        ? Object.keys(monumentDetails).filter(
            (key) =>
                !["monument_id", "id", "cree_le", "mis_a_jour_le", "utilisateur_id"].includes(key)
        )
        : [];

    const handleNext = () => {
        if (activeFieldIndex < keys.length - 1) {
            setActiveFieldIndex(activeFieldIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (activeFieldIndex > 0) {
            setActiveFieldIndex(activeFieldIndex - 1);
        }
    };

    return (
        <>
            <div className="overlay"></div>
            <div className="popup-form">
                <div className="popup-form-content">
                    <h3>Modifier les détails du monument</h3>
                    {monumentDetails && keys.length > 0 && (
                        <div className="field-container">
                            {renderField(keys[activeFieldIndex], monumentDetails[keys[activeFieldIndex]])}
                            <div className="navigation-buttons">
                                <button onClick={handlePrevious} disabled={activeFieldIndex === 0}>
                                    Précédent
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={activeFieldIndex === keys.length - 1}
                                >
                                    Suivant
                                </button>
                            </div>
                        </div>
                    )}
                    <div className="popup-form-footer">
                        <button onClick={onClose}>Annuler</button>
                        <button>Enregistrer</button>
                    </div>
                </div>
            </div>
        </>
    );
};

PopupForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    predefinedResources: PropTypes.array.isRequired,
    monumentId: PropTypes.number.isRequired,
};

export default PopupForm;

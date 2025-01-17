import React, { useState } from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import MonumentDetail from "../../models/MonumentDetail";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const [formData, setFormData] = useState({
        monument_id: "",
        utilisateur_id: "",
        materiel_disponible: "",
        repartition_budget: "",
        ressources_demandees: "",
        plan_activites: "",
        impact_environnemental: "",
        type_evenements_autorises: "",
        zones_accessibles: "",
        contraintes_acoustiques: "",
        capacite_maximale: "",
        disponibilite_stationnement: "",
        connectivite_internet: "",
        cout_par_heure: "",
        niveau_acces_infrastructures: "",
        risque_environnemental: "",
    });

    const multipleChoiceFields = {
        materiel_disponible: ["Chaises", "Tables", "Équipement audio", "Équipement lumière", "Espace extérieur pour festival musical"],
        repartition_budget: ["70 pourcent pour artistes", "20 pourcent pour logistique", "10 pourcent pour marketing"],
        ressources_demandees: ["1 scène principale", "2 groupes électrogènes", "500 chaises", "300 m2 de tapis"],
        type_evenements_autorises: ["Concerts", "Spectacles", "Événements privés", "Festivals"],
        zones_accessibles: ["Esplanade centrale", "Salle intérieure", "Toit panoramique", "Jardins"],
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleCheckboxChange = (field, option) => {
        const currentValues = String(formData[field] || "").split(",").map((val) => val.trim());
        const newValues = currentValues.includes(option)
            ? currentValues.filter((val) => val !== option)
            : [...currentValues, option];

        setFormData((prevData) => ({
            ...prevData,
            [field]: newValues.join(", "),
        }));
    };

    const handleSave = async () => {
        try {
            const newMonumentDetail = new MonumentDetail({ ...formData });
            await newMonumentDetail.create(); // Assurez-vous que `create` est implémenté dans le modèle
            onSave(); // Notifiez le parent de la sauvegarde réussie
        } catch (error) {
            console.error("Erreur lors de la création du monument :", error);
        }
    };

    const renderField = (key, value) => {
        if (multipleChoiceFields[key]) {
            const currentValues = String(value || "").split(",").map((val) => val.trim());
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
            return (
                <label key={key}>
                    {key.replace(/_/g, " ").toUpperCase()} :
                    <input
                        type={typeof value === "number" ? "number" : "text"}
                        name={key}
                        value={formData[key] || ""}
                        onChange={handleInputChange}
                    />
                </label>
            );
        }
    };

    const keys = Object.keys(formData);

    return (
        <>
            <div className="overlay"></div>
            <div className="popup-form">
                <div className="popup-form-content">
                    <h3>Créer un nouveau monument</h3>
                    <div className="form-body">
                        {keys.map((key) => renderField(key, formData[key]))}
                    </div>
                    <div className="popup-form-footer">
                        <button onClick={onClose}>Annuler</button>
                        <button onClick={handleSave}>Enregistrer</button>
                    </div>
                </div>
            </div>
        </>
    );
};

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;

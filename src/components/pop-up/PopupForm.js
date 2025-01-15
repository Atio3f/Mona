import React from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import TagsSelector from "../TagsSelector";

const PopupForm = ({ onClose, formData, setFormData, predefinedResources }) => {
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleTagsChange = (newTags) => {
        setFormData((prevData) => ({
            ...prevData,
            ressources_demandees: newTags,
        }));
    };

    const handleSubmit = async () => {
        console.log("Données du formulaire :", formData);

        /* Exemple de requête API désactivé
        try {
            const response = await fetch(
                "http://votre-api-endpoint/api/monuments_details", // Remplacez par l'URL de votre API
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData), // Envoie les données du formulaire
                }
            );

            if (response.ok) {
                console.log("Mise à jour réussie !");
                onClose(); // Ferme la popup après le succès
            } else {
                console.error("Erreur lors de la mise à jour :", response.statusText);
            }
        } catch (error) {
            console.error("Erreur réseau :", error);
        }
        */
    };

    return (
        <div className="popup-form">
            <div className="popup-form-content">
                <h3>Modifier les détails du monument</h3>
                <div className="popup-form-body">
                    <label>
                        Exigences événement :
                        <input
                            type="text"
                            name="exigences_evenement"
                            value={formData.exigences_evenement}
                            onChange={handleInputChange}
                        />
                    </label>
                    <label>
                        Participants estimés :
                        <input
                            type="number"
                            name="participants_estimes"
                            value={formData.participants_estimes}
                            onChange={handleInputChange}
                        />
                    </label>
                    <label>
                        Calendrier événement :
                        <input
                            type="text"
                            name="calendrier_evenement"
                            value={formData.calendrier_evenement}
                            onChange={handleInputChange}
                        />
                    </label>
                    <label>
                        Répartition budget :
                        <input
                            type="text"
                            name="repartition_budget"
                            value={formData.repartition_budget}
                            onChange={handleInputChange}
                        />
                    </label>
                    <label>
                        Ressources demandées :
                        <TagsSelector
                            predefinedOptions={predefinedResources}
                            selectedOptions={formData.ressources_demandees}
                            onChange={handleTagsChange}
                        />
                    </label>
                    <label>
                        Plan activités :
                        <input
                            type="text"
                            name="plan_activites"
                            value={formData.plan_activites}
                            onChange={handleInputChange}
                        />
                    </label>
                    <label>
                        Impact environnemental :
                        <input
                            type="text"
                            name="impact_environnemental"
                            value={formData.impact_environnemental}
                            onChange={handleInputChange}
                        />
                    </label>
                    <div className="popup-form-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">
                            Annuler
                        </button>
                        <button type="button" onClick={handleSubmit} className="btn-save">
                            Enregistrer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

PopupForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    predefinedResources: PropTypes.array.isRequired,
};

export default PopupForm;

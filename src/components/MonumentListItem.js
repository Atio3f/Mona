import React, { useState } from "react";
import PropTypes from "prop-types";
import { FaCog } from "react-icons/fa";
import "../css/MonumentListItem.css"; // Ajoutez les styles nécessaires
import { toast } from "react-toastify";
import TagsSelector from "./TagsSelector"; // Import du composant TagsSelector
import PopupForm from "./pop-up/PopupForm"; // Import de la popup dédiée

const MonumentListItem = ({ monument, details, isActive, onSelect }) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [formData, setFormData] = useState({
        exigences_evenement: details?.exigences_evenement || "",
        participants_estimes: details?.participants_estimes || "",
        calendrier_evenement: details?.calendrier_evenement || "",
        repartition_budget: details?.repartition_budget || "",
        ressources_demandees: details?.ressources_demandees?.split(", ") || [],
        plan_activites: details?.plan_activites || "",
        impact_environnemental: details?.impact_environnemental || "",
    });

    const predefinedResources = ["Éclairage", "Sonorisation", "Chapiteau"];

    // Gestion des changements dans les champs du formulaire
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Gestion de la sauvegarde des données
    const handleSave = async () => {
        try {
            const response = await fetch(
                `http://82.165.56.139/MonaApi/data/backPSQL/api.php/monument_details`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        monument_id: monument.id,
                        ...formData,
                        ressources_demandees: formData.ressources_demandees.join(", "),
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Erreur lors de la mise à jour des détails.");
            }

            toast.success("Détails mis à jour avec succès.");
            setIsPopupOpen(false); // Ferme la popup après la sauvegarde
        } catch (error) {
            console.error("Erreur lors de la mise à jour :", error);
            toast.error("Erreur lors de la mise à jour des détails.");
        }
    };

    return (
        <>
            <li
                onClick={onSelect}
                className={`monument-item ${isActive ? "active" : ""}`}
            >
                <div className="monument-header">
                    <ul className="monument-details">
                        <li><strong>Nom :</strong> {monument.name}</li>
                        <li><strong>Commune :</strong> {monument.commune}</li>
                        <li><strong>Type :</strong> {monument.type || "N/A"}</li>
                        <li><strong>Description :</strong> {monument.description || "Aucune description"}</li>
                        <li><strong>Date de création :</strong> {monument.creationDate || "Inconnue"}</li>
                        <li><strong>Latitude :</strong> {monument.latitude}</li>
                        <li><strong>Longitude :</strong> {monument.longitude}</li>
                    </ul>
                    <FaCog
                        className="settings-icon-item"
                        onClick={(e) => {
                            e.stopPropagation(); // Empêche la propagation pour ne pas sélectionner l'élément
                            setIsPopupOpen(true);
                        }}
                    />
                </div>
            </li>

            {isPopupOpen && (
                <PopupForm
                    title="Modifier les détails du monument"
                    onClose={() => setIsPopupOpen(false)}
                    onSave={handleSave}
                >
                    <form>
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
                                onChange={(newTags) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        ressources_demandees: newTags,
                                    }))
                                }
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
                    </form>
                </PopupForm>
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

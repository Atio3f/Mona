import React, { useState } from "react";
import PropTypes from "prop-types";
import { FaCog } from "react-icons/fa";
import "../css/MonumentListItem.css";
import { toast } from "react-toastify";
import PopupForm from "./pop-up/PopupForm";
import DisponibiliteCard from "./DisponibiliteCard"; // Import pour DisponibiliteCard

const MonumentListItem = ({ monument, details, isActive, onSelect }) => {
    console.log(monument);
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

    const predefinedResources = [
        "Éclairage",
        "Sonorisation",
        "Chapiteau",
        "Vidéo-Projection",
        "Scène",
        "Podium",
        "Décoration",
        "Mobilier",
        "Électricité",
        "Chauffage",
        "Climatisation",
        "Infographie",
        "Photographie",
        "Transport",
        "Sécurité",
        "Catering",
        "Signalétique",
        "Accès Internet",
        "Équipements Audiovisuels",
        "Animateurs/Présentateurs",
        "Installation et Démontage"
    ];

    const handleSave = async () => {
        /*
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
            setIsPopupOpen(false);
        } catch (error) {
            console.error("Erreur lors de la mise à jour :", error);
            toast.error("Erreur lors de la mise à jour des détails.");
        }

         */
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
                            e.stopPropagation();
                            setIsPopupOpen(true);
                        }}
                    />
                </div>
            </li>

            {isPopupOpen && (
                <PopupForm
                    onClose={() => setIsPopupOpen(false)}
                    onSave={handleSave}
                    formData={formData}
                    setFormData={setFormData}
                    predefinedResources={predefinedResources}
                    monumentId={monument.id} // Passer l'ID du monument
                />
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

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import DisponibiliteCard from "../DisponibiliteCard";
import MonumentDisponibilite from "../../models/MonumentDisponibilite";
import MonumentDetail from "../../models/MonumentDetail";

const PopupForm = ({ onClose, formData, setFormData, predefinedResources, monumentId }) => {
    const [disponibilites, setDisponibilites] = useState([]);
    const [monumentDetails, setMonumentDetails] = useState(null);
    const [loadingDisponibilites, setLoadingDisponibilites] = useState(true);
    const [loadingDetails, setLoadingDetails] = useState(true);
    const [errorDisponibilites, setErrorDisponibilites] = useState(null);
    const [errorDetails, setErrorDetails] = useState(null);

    useEffect(() => {
        const fetchDisponibilites = async () => {
            try {
                setLoadingDisponibilites(true);
                const disponibilitesData = await MonumentDisponibilite.fetchByMonumentId(monumentId);
                setDisponibilites(disponibilitesData || []);
                setErrorDisponibilites(null);
            } catch (err) {
                console.error("Erreur lors du chargement des disponibilités :", err);
                setErrorDisponibilites("Erreur lors du chargement des disponibilités.");
            } finally {
                setLoadingDisponibilites(false);
            }
        };

        const fetchMonumentDetails = async () => {
            try {
                setLoadingDetails(true);
                const detailsData = await MonumentDetail.fetchByMonumentId(monumentId);
                setMonumentDetails(detailsData || null);
                setErrorDetails(null);
            } catch (err) {
                console.error("Erreur lors du chargement des détails :", err);
                setErrorDetails("Erreur lors du chargement des détails.");
            } finally {
                setLoadingDetails(false);
            }
        };

        fetchDisponibilites();
        fetchMonumentDetails();
    }, [monumentId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        console.log("Données du formulaire :", formData);
        // Implémentez la logique de soumission si nécessaire
    };

    return (
        <div className="popup-form">
            <div className="popup-form-content">
                <h3>Modifier les détails du monument</h3>
                <div className="popup-form-body">
                    <div className="left-column">
                        {loadingDetails ? (
                            <p>Chargement des détails...</p>
                        ) : errorDetails ? (
                            <p className="error-message">{errorDetails}</p>
                        ) : monumentDetails ? (
                            <>
                                <label>
                                    Exigences événement :
                                    <input
                                        type="text"
                                        name="exigences_evenement"
                                        value={formData.exigences_evenement || monumentDetails.exigences_evenement || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Participants estimés :
                                    <input
                                        type="number"
                                        name="participants_estimes"
                                        value={formData.participants_estimes || monumentDetails.participants_estimes || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Répartition budget :
                                    <input
                                        type="text"
                                        name="repartition_budget"
                                        value={formData.repartition_budget || monumentDetails.repartition_budget || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Plan activités :
                                    <input
                                        type="text"
                                        name="plan_activites"
                                        value={formData.plan_activites || monumentDetails.plan_activites || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Impact environnemental :
                                    <input
                                        type="text"
                                        name="impact_environnemental"
                                        value={formData.impact_environnemental || monumentDetails.impact_environnemental || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Capacité maximale :
                                    <input
                                        type="number"
                                        name="capacite_maximale"
                                        value={formData.capacite_maximale || monumentDetails.capacite_maximale || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label>
                                    Coût par heure :
                                    <input
                                        type="number"
                                        name="cout_par_heure"
                                        value={formData.cout_par_heure || monumentDetails.cout_par_heure || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                            </>
                        ) : (
                            <p>Aucun détail trouvé.</p>
                        )}
                    </div>
                    <div className="right-column">
                        <label>
                            Périodes de disponibilité :
                            {loadingDisponibilites ? (
                                <p>Chargement des disponibilités...</p>
                            ) : errorDisponibilites ? (
                                <p className="error-message">{errorDisponibilites}</p>
                            ) : disponibilites.length > 0 ? (
                                <div className="disponibilite-list">
                                    {disponibilites.map((dispo) => (
                                        <DisponibiliteCard key={dispo.id} disponibilite={dispo} />
                                    ))}
                                </div>
                            ) : (
                                <p>Aucune disponibilité trouvée.</p>
                            )}
                        </label>
                    </div>
                </div>
                <div className="popup-form-footer">
                    <button onClick={handleSubmit}>Enregistrer</button>
                    <button onClick={onClose}>Annuler</button>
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
    monumentId: PropTypes.number.isRequired,
};

export default PopupForm;

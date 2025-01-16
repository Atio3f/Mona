import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import DisponibiliteCard from "../DisponibiliteCard";
import MonumentDisponibilite from "../../models/MonumentDisponibilite";

const PopupForm = ({ onClose, formData, setFormData, predefinedResources, monumentId }) => {
    const [disponibilites, setDisponibilites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDisponibilites = async () => {
            try {
                const data = await MonumentDisponibilite.fetchByMonumentId(monumentId);
                setDisponibilites(data);
                console.log("Disponibilités pour le monument "+ monumentId + data);
            } catch (error) {
                console.error("Erreur lors du chargement des disponibilités :", error);
                //alert("Impossible de charger les disponibilités. Veuillez réessayer plus tard.");
            } finally {
                setLoading(false);
            }
        };

        loadDisponibilites();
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
                        Périodes de disponibilité :
                        {loading ? (
                            <p>Chargement des disponibilités...</p>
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
                        {/* Ce champ peut être transformé selon vos besoins */}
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
    monumentId: PropTypes.number.isRequired,
};

export default PopupForm;

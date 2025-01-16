import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "../../css/PopupForm.css";
import DisponibiliteCard from "../DisponibiliteCard";
import MonumentDisponibilite from "../../models/MonumentDisponibilite";
import MonumentDetail from "../../models/MonumentDetail";

const PopupForm = ({ onClose, formData, setFormData, predefinedResources, monumentId }) => {
    const [disponibilites, setDisponibilites] = useState([]);
    const [monumentDetails, setMonumentDetails] = useState(null);
    const [activeTab, setActiveTab] = useState("general");

    useEffect(() => {
        const fetchDisponibilites = async () => {
            const disponibilitesData = await MonumentDisponibilite.fetchByMonumentId(monumentId);
            setDisponibilites(disponibilitesData || []);
        };

        const fetchMonumentDetails = async () => {
            const detailsData = await MonumentDetail.fetchByMonumentId(monumentId);
            setMonumentDetails(detailsData || null);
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

    const renderTabContent = () => {
        if (activeTab === "general") {
            return (
                <div className="tab-content">
                    {monumentDetails &&
                        Object.keys(monumentDetails)
                            .filter(
                                (key) =>
                                    key !== "monument_id" &&
                                    key !== "id" &&
                                    key !== "utilisateur_id" // Exclusion du champ utilisateur_id
                            )
                            .map((key, index) => (
                                <label key={index}>
                                    {key.replace(/_/g, " ").toUpperCase()} :
                                    <input
                                        type={typeof monumentDetails[key] === "number" ? "number" : "text"}
                                        name={key}
                                        value={formData[key] || monumentDetails[key] || ""}
                                        onChange={handleInputChange}
                                    />
                                </label>
                            ))}
                </div>
            );
        } else if (activeTab === "availability") {
            return (
                <div className="tab-content">
                    {disponibilites.map((dispo) => (
                        <DisponibiliteCard key={dispo.id} disponibilite={dispo} />
                    ))}
                </div>
            );
        }
    };

    return (
        <>
            <div className="overlay"></div>
            <div className="popup-form">
                <div className="popup-form-content">
                    <h3>Modifier les détails du monument</h3>
                    <div className="tabs">
                        <button className={activeTab === "general" ? "active" : ""} onClick={() => setActiveTab("general")}>
                            Informations Générales
                        </button>
                        <button className={activeTab === "availability" ? "active" : ""} onClick={() => setActiveTab("availability")}>
                            Disponibilités
                        </button>
                    </div>
                    {renderTabContent()}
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

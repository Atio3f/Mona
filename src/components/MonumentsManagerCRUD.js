import React, { useState, useEffect } from "react";
import Monument from "../models/Monument";
import { FaPenNib, FaTrashAlt, FaCog } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/MonumentsManagerCRUD.css";

const MonumentsManagerCRUD = () => {
    const [monuments, setMonuments] = useState([]);
    const [monumentDetails, setMonumentDetails] = useState({});
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    // Charger les monuments liés à l'utilisateur
    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            Monument.fetchByUserId(user.id)
                .then((data) => {
                    setMonuments(data);
                })
                .catch((error) => {
                    console.error("Erreur lors du chargement des monuments :", error);
                    toast.error("Erreur lors du chargement des monuments.");
                });
        } else {
            toast.warn("Accès refusé. Vous n'êtes pas autorisé à gérer les monuments.");
        }
    }, []);

    // Ouvrir le panneau de modification avec les détails spécifiques à monument_details
    const handleOpenPanel = (monument) => {
        // Charger les détails spécifiques à monument_details depuis la base
        Monument.fetchDetailsByMonumentId(monument.id)
            .then((details) => {
                setMonumentDetails(details);
                setIsPanelOpen(true);
            })
            .catch((error) => {
                console.error("Erreur lors de la récupération des détails :", error);
                toast.error("Erreur lors de la récupération des détails.");
            });
    };

    // Fermer le panneau de modification
    const handleClosePanel = () => {
        setIsPanelOpen(false);
        setMonumentDetails({});
    };

    // Gérer les changements dans les champs du formulaire
    const handleInputChange = (field, value) => {
        setMonumentDetails((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    // Sauvegarder les changements
    const handleSave = () => {
        // Implémenter la sauvegarde via une API
        console.log("Enregistrer les changements :", monumentDetails);
        toast.success("Paramètres enregistrés avec succès !");
        handleClosePanel();
    };

    return (
        <div className="monuments-manager-container">
            <ToastContainer autoClose={3000} />
            <div className="header-container">
                <h2 className="crud-title">Gestion des Monuments</h2>
                <div className="header-buttons">
                    <button
                        onClick={() => setIsPanelOpen(!isPanelOpen)}
                        className="toggle-panel-button"
                    >
                        <FaCog /> Paramètres
                    </button>
                </div>
            </div>

            <div className="main-content">
                <div
                    className={`monuments-table-container ${
                        isPanelOpen ? "split" : ""
                    }`}
                >
                    <table className="monuments-table">
                        <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Commune</th>
                            <th>Type</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {monuments.map((monument) => (
                            <tr key={monument.id}>
                                <td
                                    onClick={() => handleOpenPanel(monument)}
                                    style={{
                                        cursor: "pointer",
                                        color: "#007bff",
                                        textDecoration: "underline",
                                    }}
                                >
                                    {monument.name}
                                </td>
                                <td>{monument.commune || "N/A"}</td>
                                <td>{monument.type || "N/A"}</td>
                                <td>
                                    <button
                                        onClick={() =>
                                            console.log("Modifier", monument.id)
                                        }
                                        className="edit-button"
                                    >
                                        <FaPenNib />
                                    </button>
                                    <button
                                        onClick={() =>
                                            console.log("Supprimer", monument.id)
                                        }
                                        className="delete-button"
                                    >
                                        <FaTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {isPanelOpen && (
                    <div className="settings-panel">
                        <h3>Détails Spécifiques</h3>
                        <form className="settings-form">
                            <div className="form-group">
                                <h4>Paramètres</h4>
                                <label>Disponibilité</label>
                                <input
                                    type="text"
                                    value={monumentDetails.is_available || ""}
                                    onChange={(e) =>
                                        handleInputChange("is_available", e.target.value)
                                    }
                                />
                                <label>Nombre d'événements</label>
                                <input
                                    type="number"
                                    value={monumentDetails.events_count || ""}
                                    onChange={(e) =>
                                        handleInputChange("events_count", e.target.value)
                                    }
                                />
                                <label>Types d'événements préférés</label>
                                <input
                                    type="text"
                                    value={monumentDetails.preferred_event_types || ""}
                                    onChange={(e) =>
                                        handleInputChange("preferred_event_types", e.target.value)
                                    }
                                />
                                <label>Ressources</label>
                                <textarea
                                    value={monumentDetails.resources || ""}
                                    onChange={(e) =>
                                        handleInputChange("resources", e.target.value)
                                    }
                                />
                                <label>Maintenance</label>
                                <textarea
                                    value={monumentDetails.maintenance_schedule || ""}
                                    onChange={(e) =>
                                        handleInputChange("maintenance_schedule", e.target.value)
                                    }
                                />
                                <label>Capacité maximale</label>
                                <input
                                    type="number"
                                    value={monumentDetails.capacity_limit || ""}
                                    onChange={(e) =>
                                        handleInputChange("capacity_limit", e.target.value)
                                    }
                                />
                                <label>Règles des visiteurs</label>
                                <textarea
                                    value={monumentDetails.visitor_rules || ""}
                                    onChange={(e) =>
                                        handleInputChange("visitor_rules", e.target.value)
                                    }
                                />
                                <label>Commentaires</label>
                                <textarea
                                    value={monumentDetails.comments || ""}
                                    onChange={(e) =>
                                        handleInputChange("comments", e.target.value)
                                    }
                                />
                                <label>Note utilisateur</label>
                                <input
                                    type="text"
                                    value={monumentDetails.user_rating || ""}
                                    onChange={(e) =>
                                        handleInputChange("user_rating", e.target.value)
                                    }
                                />
                            </div>
                            <div className="form-buttons">
                                <button
                                    type="button"
                                    className="save-button"
                                    onClick={handleSave}
                                >
                                    Enregistrer
                                </button>
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={handleClosePanel}
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MonumentsManagerCRUD;

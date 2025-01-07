import React, { useState, useEffect } from "react";
import Monument from "../models/Monument";
import { FaPenNib, FaTrashAlt, FaCog } from "react-icons/fa"; // Icône Paramètres
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/MonumentsManagerCRUD.css";

const MonumentsManagerCRUD = () => {
    const [monuments, setMonuments] = useState([]);
    const [monumentDetails, setMonumentDetails] = useState({});
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            Monument.fetchByUserId(user.id)
                .then((data) => setMonuments(data))
                .catch(() => toast.error("Erreur lors du chargement des monuments."));
        } else {
            toast.warn("Accès refusé.");
        }
    }, []);

    const handleOpenPanel = (monument) => {
        setMonumentDetails(monument);
        setIsPanelOpen(true);
    };

    const handleClosePanel = () => {
        setIsPanelOpen(false);
        setMonumentDetails({});
    };

    const handleInputChange = (field, value) => {
        setMonumentDetails((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSave = () => {
        toast.success("Paramètres enregistrés avec succès !");
        handleClosePanel();
    };

    const handleAddMonument = () => {
        toast.info("Ajouter un nouveau monument (fonctionnalité à implémenter).");
    };

    return (
        <div className="monuments-manager-container">
            <ToastContainer autoClose={3000} />
            <div className="header-container">
                <h2 className="crud-title">Gestion des Monuments</h2>
                <div className="header-buttons">
                    <button
                        onClick={() => handleAddMonument()}
                        className="add-button"
                    >
                        Ajouter
                    </button>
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
                        isPanelOpen ? "with-panel" : ""
                    }`}
                >
                    <table className="monuments-table">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Adresse</th>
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
                                    <td>{monument.address}</td>
                                    <td>{monument.type}</td>
                                    <td>
                                        <button
                                            onClick={() => console.log("Modifier", monument.id)}
                                            className="edit-button"
                                        >
                                            <FaPenNib />
                                        </button>
                                        <button
                                            onClick={() => console.log("Supprimer", monument.id)}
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
                        <h3>Modifier les Détails du Monument</h3>
                        {monumentDetails.name ? (
                            <form className="settings-form">
                                <div className="form-group">
                                    <h4>Informations Générales</h4>
                                    <label>Nom</label>
                                    <input
                                        type="text"
                                        value={monumentDetails.name || ""}
                                        onChange={(e) =>
                                            handleInputChange("name", e.target.value)
                                        }
                                    />
                                    <label>Adresse</label>
                                    <input
                                        type="text"
                                        value={monumentDetails.address || ""}
                                        onChange={(e) =>
                                            handleInputChange("address", e.target.value)
                                        }
                                    />
                                    <label>Type</label>
                                    <input
                                        type="text"
                                        value={monumentDetails.type || ""}
                                        onChange={(e) =>
                                            handleInputChange("type", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <h4>Paramètres</h4>
                                    <label>Capacité</label>
                                    <input
                                        type="number"
                                        value={monumentDetails.capacity || ""}
                                        onChange={(e) =>
                                            handleInputChange("capacity", e.target.value)
                                        }
                                    />
                                    <label>Ressources Disponibles</label>
                                    <textarea
                                        value={monumentDetails.resources || ""}
                                        onChange={(e) =>
                                            handleInputChange("resources", e.target.value)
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
                        ) : (
                            <p>Sélectionnez un monument pour afficher les détails.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MonumentsManagerCRUD;

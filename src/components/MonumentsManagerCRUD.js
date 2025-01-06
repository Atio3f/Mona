import React, { useState, useEffect } from "react";
import Monument from "../models/Monument";
import { FaPenNib, FaCheck, FaTrashAlt, FaInfoCircle } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ParcheminPopup from "./ParcheminPopup";
import "../css/MonumentsManagerCRUD.css";

const MonumentsManagerCRUD = () => {
    const [monuments, setMonuments] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [editingMonumentId, setEditingMonumentId] = useState(null);
    const [monumentEdits, setMonumentEdits] = useState({});
    const [expandedMonument, setExpandedMonument] = useState(null);

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [popupContent, setPopupContent] = useState({});

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            setCurrentUser(user);

            Monument.fetchByUserId(user.id)
                .then((data) => setMonuments(data))
                .catch((error) => {
                    console.error("Erreur lors du chargement des monuments :", error);
                    toast.error("Erreur lors du chargement des monuments !");
                });
        } else {
            toast.warn("Vous n'avez pas l'autorisation d'accéder à cette page.");
        }
    }, []);

    const handleToggleDetails = (id) => {
        setExpandedMonument((prev) => (prev === id ? null : id));
    };

    const isMonumentModified = (original, edits) => {
        for (const key in edits) {
            if (original[key] !== edits[key]) {
                return true;
            }
        }
        return false;
    };

    const handleEditClick = async (monument) => {
        if (editingMonumentId === monument.id) {
            if (!isMonumentModified(monument, monumentEdits)) {
                toast.info("Aucune modification détectée !");
                setEditingMonumentId(null);
                return;
            }

            try {
                const updatedMonument = await new Monument(monumentEdits).update();
                setMonuments((prevMonuments) =>
                    prevMonuments.map((m) =>
                        m.id === updatedMonument.id ? updatedMonument : m
                    )
                );
                setEditingMonumentId(null);
                setMonumentEdits({});
                toast.success("Monument modifié avec succès !");
            } catch (error) {
                console.error("Erreur lors de la mise à jour :", error);
                toast.error("Une erreur est survenue lors de la mise à jour.");
            }
        } else {
            setEditingMonumentId(monument.id);
            setMonumentEdits(monument);
        }
    };

    const handleEditChange = (field, value) => {
        setMonumentEdits((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleDelete = (id) => {
        setPopupContent({
            title: "Confirmation de suppression",
            content: (
                <div>
                    <p>Êtes-vous sûr de vouloir supprimer ce monument ?</p>
                    <div className="popup-buttons">
                        <button
                            className="confirm-button"
                            onClick={() => confirmDelete(id)}
                        >
                            Oui
                        </button>
                        <button
                            className="cancel-button"
                            onClick={() => setIsPopupOpen(false)}
                        >
                            Non
                        </button>
                    </div>
                </div>
            ),
        });
        setIsPopupOpen(true);
    };

    const confirmDelete = async (id) => {
        try {
            await Monument.deleteById(id);
            setMonuments((prevMonuments) =>
                prevMonuments.filter((monument) => monument.id !== id)
            );
            toast.success("Monument supprimé avec succès !");
        } catch (error) {
            console.error("Erreur lors de la suppression :", error);
            toast.error("Une erreur est survenue lors de la suppression.");
        } finally {
            setIsPopupOpen(false);
        }
    };

    return (
        <div className="monuments-manager-crud">
            <ToastContainer autoClose={3000} />
            <div className="header-container">
                <h2 className="crud-title">Gestion des Monuments</h2>
                <button onClick={() => setEditingMonumentId(null)} className="add-button">
                    Ajouter
                </button>
            </div>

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
                {monuments.length > 0 ? (
                    monuments.map((monument) => (
                        <React.Fragment key={monument.id}>
                            <tr>
                                <td>
                                    {editingMonumentId === monument.id ? (
                                        <input
                                            type="text"
                                            value={monumentEdits.name || ""}
                                            onChange={(e) =>
                                                handleEditChange("name", e.target.value)
                                            }
                                        />
                                    ) : (
                                        monument.name
                                    )}
                                </td>
                                <td>
                                    {editingMonumentId === monument.id ? (
                                        <input
                                            type="text"
                                            value={monumentEdits.address || ""}
                                            onChange={(e) =>
                                                handleEditChange("address", e.target.value)
                                            }
                                        />
                                    ) : (
                                        monument.address
                                    )}
                                </td>
                                <td>
                                    {editingMonumentId === monument.id ? (
                                        <input
                                            type="text"
                                            value={monumentEdits.type || ""}
                                            onChange={(e) =>
                                                handleEditChange("type", e.target.value)
                                            }
                                        />
                                    ) : (
                                        monument.type
                                    )}
                                </td>
                                <td className="action-buttons">
                                    <button
                                        onClick={() => handleEditClick(monument)}
                                        className="edit-button"
                                    >
                                        {editingMonumentId === monument.id ? (
                                            <FaCheck style={{ color: "green" }} />
                                        ) : (
                                            <FaPenNib style={{ color: "#F4E3C3" }} />
                                        )}
                                    </button>
                                    <button
                                        onClick={() => handleDelete(monument.id)}
                                        className="delete-button"
                                    >
                                        <FaTrashAlt style={{ color: "red" }} />
                                    </button>
                                    <button
                                        onClick={() => handleToggleDetails(monument.id)}
                                        className="detail-button"
                                    >
                                        <FaInfoCircle style={{ color: "#007bff" }} />
                                    </button>
                                </td>
                            </tr>
                            {expandedMonument === monument.id && (
                                <tr>
                                    <td colSpan="4" className="details-row">
                                        <div className="details-content">
                                            <ul>
                                                <li>
                                                    <strong>Description:</strong> {monument.historicalDescription}
                                                </li>
                                                <li>
                                                    <strong>Capacité:</strong> {monument.capacityLimit} visiteurs
                                                </li>
                                                <li>
                                                    <strong>Coordonnées:</strong> ({monument.latitude}, {monument.longitude})
                                                </li>
                                            </ul>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </React.Fragment>
                    ))
                ) : (
                    <tr>
                        <td colSpan="4" className="no-monuments-message">
                            Aucun monument trouvé.
                        </td>
                    </tr>
                )}
                </tbody>
            </table>

            <ParcheminPopup
                isOpen={isPopupOpen}
                title={popupContent.title}
                content={popupContent.content}
                onClose={() => setIsPopupOpen(false)}
            />
        </div>
    );
};

export default MonumentsManagerCRUD;

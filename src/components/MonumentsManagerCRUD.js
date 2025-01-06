import React, { useState, useEffect } from "react";
import Monument from "../models/Monument";
import "../css/MonumentsManagerCRUD.css";

const MonumentsManagerCRUD = () => {
    const [monuments, setMonuments] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [formMonument, setFormMonument] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [expandedMonument, setExpandedMonument] = useState(null); // ID du monument déplié

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            setCurrentUser(user);

            Monument.fetchByUserId(user.id)
                .then((data) => setMonuments(data))
                .catch((error) => {
                    console.error("Erreur lors du chargement des monuments :", error);
                    alert("Une erreur est survenue lors du chargement des monuments.");
                });
        } else {
            alert("Vous n'avez pas l'autorisation d'accéder à cette page.");
        }
    }, []);

    const handleToggleDetails = (id) => {
        setExpandedMonument((prev) => (prev === id ? null : id)); // Déplie/replie
    };

    return (
        <div className="monuments-manager-crud">
            <h2 className="crud-title">Gestion des Monuments</h2>
            <button onClick={() => setFormMonument({})} className="add-button">
                Ajouter un Monument
            </button>

            {/* Liste des monuments */}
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
                                <td>{monument.name}</td>
                                <td>{monument.address}</td>
                                <td>{monument.type}</td>
                                <td className="action-buttons">
                                    <button
                                        onClick={() => handleToggleDetails(monument.id)}
                                        className="toggle-details-button"
                                    >
                                        {expandedMonument === monument.id
                                            ? "Réduire"
                                            : "Détails"}
                                    </button>
                                    <button
                                        onClick={() => setFormMonument(monument)}
                                        className="edit-button"
                                    >
                                        Modifier
                                    </button>
                                    <button
                                        onClick={() => Monument.deleteById(monument.id)}
                                        className="delete-button"
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>

                            {/* Contenu dépliable */}
                            {expandedMonument === monument.id && (
                                <tr className="details-row">
                                    <td colSpan="4">
                                        <div className="details-content">
                                            <p>
                                                <strong>Description :</strong>{" "}
                                                {monument.historicalDescription}
                                            </p>
                                            <p>
                                                <strong>Capacité :</strong>{" "}
                                                {monument.capacityLimit} visiteurs
                                            </p>
                                            <p>
                                                <strong>Horaires :</strong>{" "}
                                                {monument.maintenanceSchedule}
                                            </p>
                                            <p>
                                                <strong>Coordonnées :</strong> (
                                                {monument.latitude}, {monument.longitude})
                                            </p>
                                            <p>
                                                <strong>Statut :</strong>{" "}
                                                {monument.protectionStatus}
                                            </p>
                                            <p>
                                                <strong>Manager :</strong>{" "}
                                                {monument.responsibleUserId || "Non assigné"}
                                            </p>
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

            {/* Formulaire pour ajouter ou modifier un monument */}
            {formMonument && (
                <form className="monument-form">
                    <h3>{isEditing ? "Modifier un Monument" : "Ajouter un Monument"}</h3>
                    {/* Champs du formulaire */}
                </form>
            )}
        </div>
    );
};

export default MonumentsManagerCRUD;

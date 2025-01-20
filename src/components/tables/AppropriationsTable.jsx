import React, { useState, useEffect } from "react";
import MonumentDetail from "../../models/MonumentDetail"; // Assurez-vous que le modèle est correctement importé
import Monument from "../../models/Monument"; // Importez le modèle Monument
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa"; // Import des icônes
import "../../css/AppropriationsTable.css"; // CSS correspondant

const AppropriationsTable = () => {
    const [requests, setRequests] = useState([]); // État pour stocker les demandes
    const [monumentAddresses, setMonumentAddresses] = useState({}); // État pour stocker les adresses des monuments

    // Récupération des demandes en attente
    useEffect(() => {
        const fetchAppropriations = async () => {
            try {
                const data = await MonumentDetail.fetchByEtat("en attente de verification");
                setRequests(data);
            } catch (error) {
                console.error("Erreur lors du chargement des demandes :", error);
            }
        };

        fetchAppropriations();
    }, []);

    // Charge les adresses des monuments en utilisant Monument.fetchAdresseById
    useEffect(() => {
        const loadMonumentAddresses = async () => {
            const addresses = { ...monumentAddresses }; // Copie pour éviter de réinitialiser à chaque rendu
            for (const request of requests) {
                if (!addresses[request.monument_id]) {
                    try {
                        const address = await Monument.fetchAdresseById(request.monument_id);
                        addresses[request.monument_id] = address;
                    } catch (error) {
                        console.error("Erreur lors de la récupération de l'adresse :", error);
                        addresses[request.monument_id] = "Adresse introuvable";
                    }
                }
            }
            setMonumentAddresses(addresses); // Mise à jour de l'état après la boucle
        };

        if (requests.length > 0) {
            loadMonumentAddresses();
        }
    }, [requests]);

    // Actions pour accepter ou refuser une demande
    const handleAccept = async (id) => {
        try {
            await fetch(`/api/appropriations/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ etat: "accepte" }),
            });
            setRequests(requests.filter((request) => request.id !== id)); // Supprime la demande de la liste
        } catch (error) {
            console.error("Erreur lors de l'acceptation de la demande :", error);
        }
    };

    const handleReject = async (id) => {
        try {
            await fetch(`/api/appropriations/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ etat: "refuse" }),
            });
            setRequests(requests.filter((request) => request.id !== id)); // Supprime la demande de la liste
        } catch (error) {
            console.error("Erreur lors du refus de la demande :", error);
        }
    };

    // Affichage du tableau
    return (
        <div className="appropriations-table-container">
            <h3>Demandes en attente</h3>
            <table className="appropriations-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Utilisateur</th>
                    <th>Monument</th>
                    <th>Adresse du Monument</th>
                    <th>Facture PDF</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {requests.map((request) => (
                    <tr key={request.id}>
                        <td>{request.id}</td>
                        <td>{request.utilisateur_id}</td>
                        <td>{request.monument_id}</td>
                        <td>{monumentAddresses[request.monument_id] || "Chargement..."}</td>
                        <td>
                            {request.facture_pdf ? (
                                <a
                                    href={`http://82.165.56.139/MonaApi/data/tmp/${request.facture_pdf}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Voir
                                </a>
                            ) : (
                                "Non disponible"
                            )}
                        </td>
                        <td>
                            <FaCheckCircle
                                className="action-icon accept-icon"
                                title="Accepter"
                                onClick={() => handleAccept(request.id)}
                            />
                            <FaTimesCircle
                                className="action-icon reject-icon"
                                title="Refuser"
                                onClick={() => handleReject(request.id)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default AppropriationsTable;

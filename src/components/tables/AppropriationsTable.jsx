import React, { useState, useEffect } from "react";
import "../css/AppropriationsTable.css"; // Assurez-vous d'avoir le CSS correspondant

const AppropriationsTable = () => {
    const [requests, setRequests] = useState([]); // État pour stocker les demandes
    const [monumentAddresses, setMonumentAddresses] = useState({}); // État pour stocker les adresses des monuments

    // Récupération des demandes en attente
    useEffect(() => {
        const fetchAppropriations = async () => {
            try {
                const response = await fetch("/api/appropriations?etat=en attente de verification");
                const data = await response.json();
                setRequests(data);
            } catch (error) {
                console.error("Erreur lors du chargement des demandes :", error);
            }
        };

        fetchAppropriations();
    }, []);

    // Récupération de l'adresse d'un monument par son ID
    const fetchMonumentAddress = async (monumentId) => {
        try {
            const response = await fetch(`/api/monuments/${monumentId}`);
            const data = await response.json();
            return data.adresse; // Supposons que l'API retourne l'adresse dans "data.adresse"
        } catch (error) {
            console.error("Erreur lors de la récupération de l'adresse du monument :", error);
            return "Adresse introuvable";
        }
    };

    // Charge les adresses des monuments
    useEffect(() => {
        const loadMonumentAddresses = async () => {
            const addresses = {};
            for (const request of requests) {
                if (!addresses[request.monument_id]) {
                    addresses[request.monument_id] = await fetchMonumentAddress(request.monument_id);
                }
            }
            setMonumentAddresses(addresses);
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
            <h3>Demandes d'appropriation</h3>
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
                                    href={`data:application/pdf;base64,${request.facture_pdf}`}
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
                            <button onClick={() => handleAccept(request.id)}>Accepter</button>
                            <button onClick={() => handleReject(request.id)}>Refuser</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default AppropriationsTable;

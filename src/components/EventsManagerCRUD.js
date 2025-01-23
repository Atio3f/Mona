import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/EventsManagerCRUD.css"; // Fichier CSS spécifique
import { AiOutlineMessage } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import MonumentDetails from "../views/MonumentDetails";
import { useNavigate } from "react-router-dom";
import EvenementCardGestion from "./EvenementCardGestion";

const EventsManagerCRUD = () => {
    const [evenementsUtil, setEvenementsUtil] = useState([]); // Événements de l'utilisateur connecté
    const [evenementsHisto, setEvenementsHisto] = useState([]); // Événements passés
    const [evenementsAVenir, setEvenementsAVenir] = useState([]); // Événements futurs
    const [historiqueEventsOpen, setHistoriqueEventsOpen] = useState(true);
    const [aVenirEventsOpen, setAVenirEventsOpen] = useState(true);
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    const [selectedMonument, setSelectedMonument] = useState(null);
    const navigate = useNavigate();

    /**
     * Charger les événements en fonction de l'utilisateur
     * sépare les évènements dont la date de début est antérieure à la date du jour(dans evenementsHisto) des autres(dans evenementsAVenir)
     * */

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === 3) {
            setCurrentUser(user);
            // Charger les événements pour l'utilisateur
            Evenement.fetchByUserId(user.id)
                .then((data) => {
                    // Trier les événements par date (croissant)
                    const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

                    // Mettre à jour les événements triés
                    setEvenementsUtil(sortedData);
                    console.log(data);
                    // Diviser en événements passés et futurs
                    const currentDate = new Date();
                    console.log(currentDate);
                    setEvenementsHisto(sortedData.filter((event) => new Date(event.date_debut) < currentDate));
                    setEvenementsAVenir(sortedData.filter((event) => new Date(event.date_debut) >= currentDate));
                })
                .catch(() => toast.error("Erreur lors du chargement des événements."));
                
        } else {
            toast.warn("Accès refusé.");
        }
    }, []);

    //Fonction servant à aller à la page de négociation pour l'évènement
    const GetConversationEvent = (evenement) => {
        sessionStorage.setItem("eventId", JSON.stringify(evenement.id));
        navigate(`/negociation`);// /${evenement.id}`);
    };

    const getMonumentDetailsEvent = (evenement) => {
        setSelectedMonument(evenement.monument);
    };

    const handleBack = () => {
        setSelectedMonument(null);
    };

    

    return (
        <div className="events-manager-container">
            {selectedMonument ? (
                <MonumentDetails monument={selectedMonument} onBack={handleBack} />
            ) : (
                <div className="events-sections">
                    <div className="historiqueEvents">
                        <button
                            onClick={() => setHistoriqueEventsOpen(!historiqueEventsOpen)}
                            className="toggle-event-button"
                        >
                            Historique
                        </button>
                        {historiqueEventsOpen && (
                            <div className="listEvents">
                                
                                {evenementsHisto.length > 0 ? (
                                    evenementsHisto.map((evenement) => (
                                        <EvenementCardGestion key={evenement.id} event={evenement} moment={"histo"}/>
                                        
                                    ))
                                ) : (
                                    <p className="no-monuments-message">Aucun événement passé trouvé.</p>
                                )}
                            </div>
                        )}
                    </div>
                        <hr className={"hrEvents" +( (aVenirEventsOpen || historiqueEventsOpen) ? "" : " hidden")}></hr>
                    <div className="aVenirEvents">
                        <button
                            onClick={() => setAVenirEventsOpen(!aVenirEventsOpen)}
                            className="toggle-event-button"
                        >
                            À Venir
                        </button>
                        {aVenirEventsOpen && (
                            <div className="listEvents">

                                {evenementsAVenir.length > 0 ? (
                                    evenementsAVenir.map((evenement) => (
                                        <EvenementCardGestion key={evenement.id} event={evenement} moment={"aVenir"}/>
                                        ))
                                ) : (
                                    <p className="no-monuments-message">Aucun événement futur trouvé.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventsManagerCRUD;

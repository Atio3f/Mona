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
    const [historiqueEventsOpen, setHistoriqueEventsOpen] = useState(false);
    const [aVenirEventsOpen, setAVenirEventsOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    const [selectedMonument, setSelectedMonument] = useState(null);
    const navigate = useNavigate();

    // Charger les événements en fonction de l'utilisateur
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

                    // Diviser en événements passés et futurs
                    const currentDate = new Date();
                    setEvenementsHisto(sortedData.filter((event) => new Date(event.date) < currentDate));
                    setEvenementsAVenir(sortedData.filter((event) => new Date(event.date) >= currentDate));
                })
                .catch(() => toast.error("Erreur lors du chargement des événements."));
        } else {
            toast.warn("Accès refusé.");
        }
    }, []);

    const GetConversationEvent = (evenement) => {
        sessionStorage.setItem("eventId", JSON.stringify(evenement.id));
        navigate(`/negociation`);// /${evenement.id}`);
    };

    const modifEvent = (evenement) => {
        navigate(`/edit-event/${evenement.id}`);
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
                <>
                    <div className="historiqueEvents">
                        <button
                            onClick={() => setHistoriqueEventsOpen(!historiqueEventsOpen)}
                            className="toggle-event-button"
                        >
                            Historique
                        </button>
                        {historiqueEventsOpen && (
                            <div className="listEvents">
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>
                                <EvenementCardGestion event={new Evenement()} type={"histo"}/>

                                {evenementsHisto.length > 0 ? (
                                    evenementsHisto.map((evenement) => (
                                        <EvenementCardGestion event={evenement} type={"histo"}/>
                                        /*<div key={evenement.id} className="eventHisto">
                                            <h3>{evenement.title}</h3>
                                            <p>
                                                {evenement.date} (il y a {calcDiffDay(evenement.date) * -1} jours).
                                            </p>
                                            <h4>Lieu :</h4>
                                            <a
                                                className="eventLink"
                                                onClick={() => getMonumentDetailsEvent(evenement)}
                                            >
                                                {evenement.location}
                                            </a>
                                        </div>*/
                                    ))
                                ) : (
                                    <p className="no-monuments-message">Aucun événement passé trouvé.</p>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="aVenirEvents">
                        <button
                            onClick={() => setAVenirEventsOpen(!aVenirEventsOpen)}
                            className="toggle-event-button"
                        >
                            À Venir
                        </button>
                        {aVenirEventsOpen && (
                            <div className="listEvents">
                                <EvenementCardGestion event={new Evenement()} type={"aVenir"}/>

                                {evenementsAVenir.length > 0 ? (
                                    evenementsAVenir.map((evenement) => (
                                        <EvenementCardGestion event={evenement} type={"aVenir"}/>
                                        /*
                                        <div key={evenement.id} className="eventAVenir">
                                            <h3>{evenement.title}</h3>
                                            <p>
                                                {evenement.date} (dans {calcDiffDay(evenement.date)} jours).
                                            </p>
                                            <div>
                                                <FaEdit
                                                    className="icon"
                                                    onClick={() => modifEvent(evenement)}
                                                />
                                                <AiOutlineMessage
                                                    className="icon"
                                                    onClick={() => GetConversationEvent(evenement)}
                                                />
                                            </div>
                                        </div>
                                    */))
                                ) : (
                                    <p className="no-monuments-message">Aucun événement futur trouvé.</p>
                                )}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default EventsManagerCRUD;

import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/EventsManagerCRUD.css"; // Fichier CSS spécifique
import { AiOutlineMessage } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import MonumentDetails from "../views/MonumentDetails";
import { useNavigate } from "react-router-dom";

const EventsManagerCRUD = () => {
    const [evenements, setEvenements] = useState([]); // Tous les événements
    const [evenementsUtil, setEvenementsUtil] = useState([]); // Événements de l'utilisateur connecté
    const [evenementsHisto, setEvenenementHisto] = useState([]);
    const [evenementsAVenir, setEvenenementAVenir] = useState([]);
    const [historiqueEventsOpen, setHistoriqueEventsOpen] = useState(false);
    const [aVenirEventsOpen, setaVenirEventsOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    const [selectedMonument, setSelectedMonument] = useState(null);
    let date = new Date().toISOString().split('T')[0];
    const navigate = useNavigate();
    
    
    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        date = new Date().toISOString().split('T')[0];
        if (user && user.role === "EventManager") {
            setCurrentUser(user);
            // Si l'utilisateur est un EventManager, charger ses événements
            Evenement.fetchByResponsibleUser(user.id)
            .then((data) => {
                // Trier les événements par date (croissant)
                const sortedData =  data.sort((a, b) => new Date(a.date) - new Date(b.date));
                
                // Mettre à jour les événements triés
                setEvenementsUtil(sortedData);

                // Diviser en événements passés et futurs
                const currentDate = new Date(); // Obtenir la date actuelle
                const evenementsHisto = sortedData.filter((event) => new Date(event.date) < currentDate);
                const evenementsAVenir = sortedData.filter((event) => new Date(event.date) >= currentDate);

                // Mettre à jour les états correspondants
                setEvenenementHisto(evenementsHisto);
                setEvenenementAVenir(evenementsAVenir);

                
            })
            .catch(() => toast.error("Erreur lors du chargement des évènements."));

        } else {
            toast.warn("Accès refusé.");
        }
    }, []);
    
    const GetConversationEvent = (evenement) => {
        //Permet d'ouvrir la conversation pour l'évènement avec le 
        navigate("/negociation");// /:idEvent
    };
    const modifEvent = (evenement) => {
        //Permet d'ouvrir la conversation pour l'évènement avec le 
    };

    const getMonumentDetailsEvent = (evenement) => {
        //Permet d'ouvrir la conversation pour l'évènement avec le 
    };
    const handleBack = () => {
        // Revenir à la liste des monuments
        setSelectedMonument(null);
    };
    function calcDiffDay(eventDate){
        // Convertir les dates en objets Date
        const event = new Date(eventDate);
        const current = new Date(date);

        // Calculer la différence en millisecondes
        const diffInMs = event - current;

        // Convertir les millisecondes en jours
        const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

        return diffInDays;
    }

    return (
    <div className="events-manager-container">
        
        
        {selectedMonument ? (
            // Afficher les détails d'un monument si un monument est sélectionné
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
                {historiqueEventsOpen ? (
                    <div className="listEvents">
                        {evenementsHisto.length > 0 ? (
                            evenementsHisto.map((evenement) => (
                                <div key={evenement.id} className="eventHisto">
                                    <h3>{evenement.title}</h3>
                                    <p>
                                        {evenement.date} (il y a{" "}
                                        {calcDiffDay(evenement.date) * -1} jours).
                                    </p>
                                    <h4>Lieu :</h4>
                                    <a
                                        className="eventLink"
                                        onClick={() => getMonumentDetailsEvent()}
                                    >
                                        {evenement.location}
                                    </a>
                                </div>
                            ))
                        ) : (
                            <p className="no-monuments-message">
                                Aucun monument trouvé.
                            </p>
                        )}
                    </div>
                ) : (
                    <div></div>
                )}
            </div>
            <div className="aVenirEvents">
            <button
                onClick={() => setaVenirEventsOpen(!aVenirEventsOpen)}
                className="toggle-event-button"
            >
                A Venir
            </button>
            {aVenirEventsOpen ? (
                <div className="listEvents">
                    {evenementsAVenir.length > 0 ? (
                        evenementsAVenir.map((evenement) => (
                            <div key={evenement.id} className="eventAVenir">
                                <h3>{evenement.title}</h3>
                                <p>
                                    {evenement.date} (dans{" "}
                                    {calcDiffDay(evenement.date)} jours).
                                </p>
                                <div>
                                    <FaEdit
                                        className="icon"
                                        onClick={() => modifEvent(evenement)}
                                    />
                                    <AiOutlineMessage
                                        className="icon"
                                        onClick={() =>
                                            GetConversationEvent(evenement)
                                        }
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div>
                            <p className="no-monuments-message">
                                Aucun monument trouvé.
                            </p>

                        </div>
                        
                    )}
                </div>
            ) : (
                <div></div>
            )}
        </div>
    </>
)}
    </div>)


    
}
export default EventsManagerCRUD;
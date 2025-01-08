import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/EventsManagerCRUD.css"; // Fichier CSS spécifique
import { AiOutlineMessage } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";

const EventsManagerCRUD = () => {
    const [evenements, setEvenements] = useState([]); // Tous les événements
    const [evenementsUtil, setEvenementsUtil] = useState([]); // Événements de l'utilisateur connecté
    const [evenementsHisto, setEvenenementHisto] = useState([]);
    const [evenementsAVenir, setEvenenementAVenir] = useState([]);
    const [historiqueEventsOpen, setHistoriqueEventsOpen] = useState(false);
    const [aVenirEventsOpen, setaVenirEventsOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        const date = new Date().toISOString().split('T')[0];
        if (user && user.role === "EventManager") {
            setCurrentUser(user);
            // Si l'utilisateur est un EventManager, charger ses événements
            Evenement.fetchByResponsibleUser(user.id)
            .then((data) => {
                // Trier les événements par date (croissant)
                const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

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
    
    const getConversationEvent = (evenement) => {
        //Permet d'ouvrir la conversation pour l'évènement avec le 
    };
    const modifEvent = (evenement) => {
        //Permet d'ouvrir la conversation pour l'évènement avec le 
    };


    return (<div className="events-manager-container">
        <div className="historiqueEvents">
            
                <button
                    onClick={() => setHistoriqueEventsOpen(!historiqueEventsOpen)}
                    className="toggle-panel-button"
                >
                    Historique
                </button>
                {historiqueEventsOpen ? (
                    <div className="listEvents">
                        {evenementsHisto.length > 0 ? (
                            evenementsHisto.map((evenement) => (
                                <div key={evenement.id} className="eventHisto">
                                    <h3>{evenement.title}</h3> 
                                    <p>{evenement.Date}</p>
                                </div>
                                /* Pour plus tard peut être<EvenementCard
                                    key={evenement.id}
                                    evenement={evenement}
                                    onClick={() => handleEventClick(evenement)}
                                />*/
                            ))
                        ) : (
                            <p className="no-monuments-message">Aucun monument trouvé.</p>
                        )}
                    </div>) : (<div></div>)}
        </div>
        <div className="aVenirEvents">
            <button
                    onClick={() => setaVenirEventsOpen(!aVenirEventsOpen)}
                    className="toggle-panel-button"
                >
                    A Venir
            </button>
            {aVenirEventsOpen ? (<div className="listEvents"></div>) : (<div>
                {evenementsAVenir.length > 0 ? (
                            evenementsAVenir.map((evenement) => (
                                
                                <div key={evenement.id} className="eventAVenir">
                                    <h3>{evenement.title}</h3> 
                                    <p>{evenement.Date}</p>
                                    <FaEdit className="icon" onClick={() => modifEvent(evenement)}/>
                                    <AiOutlineMessage className="icon" onClick={() => getConversationEvent(evenement)}/>
                                </div>
                                /* Pour plus tard peut être<EvenementCard
                                    key={evenement.id}
                                    evenement={evenement}
                                    onClick={() => handleEventClick(evenement)}
                                />*/
                            ))
                        ) : (
                            <p className="no-monuments-message">Aucun monument trouvé.</p>
                        )} </div>)}
        </div>
        </div>)


    
}
export default EventsManagerCRUD;
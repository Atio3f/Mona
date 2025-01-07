import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/EventsManagerCRUD.css"; // Fichier CSS spécifique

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
        if (user && user.role === "EventManager") {
            setCurrentUser(user);
            // Si l'utilisateur est un EventManager, charger ses événements
            Evenement.fetchByResponsibleUser(user.id)
            .then((data) => {
                setEvenementsUtil(data); // Mettre à jour les événements filtrés
            })
            .catch(() => toast.error("Erreur lors du chargement des évènements."));
            console.log(Evenement.fetchByResponsibleUser(user.id));

            setEvenenementHisto(evenementsUtil.filter((evenement) => {
            const date = new Date().toISOString().split('T')[0];
            return date >= evenement.date;}));
            setEvenenementAVenir(evenementsUtil.filter((evenement) => {
                const date = new Date().toISOString().split('T')[0];
                return date < evenement.date;}));
        } else {
            toast.warn("Accès refusé.");
        }
    }, []);
    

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
                        <p>gherhe</p> 
                        {evenementsHisto.length > 0 ? (
                            evenementsHisto.map((evenement) => (
                                <div><h1>{evenement.title}</h1> </div>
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
                <p>gherhe</p> 
                {evenementsAVenir.length > 0 ? (
                            evenementsAVenir.map((evenement) => (
                                
                                <div><h1>{evenement.title}</h1> </div>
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
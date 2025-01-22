import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import monument1 from "../assets/monument1.jpg";
import escape1 from "../assets/escape.jpg";
import logo from "../data/logo.png";
import logo_text from "../data/TexteMona.png";
import EventSearchPopup from "../components/pop-up/EventSearchPopup";
import "../css/HomeView.css";
import CONFIG from "../config/config";
import Evenement from "../models/Evenement";

const HomeView = () => {
    const [events, setEvents] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    const fetchEvents = async (filters) => {
        console.log("Filter envoyés : " + filters);
        try {
            const queryParams = new URLSearchParams(filters).toString();
            const url = `${CONFIG.BASE_URL}monument_evenement?${queryParams}`;

            console.log("URL : " + url);

            const response = await fetch(url, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });

            if (!response.ok) {
                console.error("Erreur API :", response.status, response.statusText);
                return;
            }

            const text = await response.text();
            if (text.trim() === "") {
                console.warn("Réponse vide reçue de l'API.");
                setEvents([]);
                setShowResults(true);
                return;
            }

            const data = JSON.parse(text);
            const transformedEvents = data.map(event => new Evenement(
                event.id,
                event.titre,
                event.date_debut,
                event.date_fin,
                event.heure_debut,
                event.heure_fin,
                event.exterieur,
                event.nb_places,
                event.prix,
                event.description,
                event.objet_requis,
                event.statut,
                event.type,
                event.note,
                event.date_ajout,
                event.derniere_maj,
                event.nb_tickets_vendus,
                event.id_monument,
                event.id_user,
                event.statut_approbation,
                event.type_evenement,
                event.besoins_logistiques,
                event.conditions_annulation,
                event.niveau_sonore_prev,
                event.besoin_parking,
                event.equipements_specifiques,
                event.exigences_sanitaires,
                event.budget_detaille
            ));

            setEvents(transformedEvents); // Mise à jour de l'état avec des objets Evenement
            console.log(transformedEvents);
            setShowResults(true);
        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };



    useEffect(() => {
        // Affiche le popup après 500 ms
        const timeout = setTimeout(() => setShowPopup(true), 500);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="home-view">
            {/* Header */}
            <header className="home-header">
                <Link to="/monuments" className="logo-container">
                    <img src={logo} alt="logo" className="logo" />
                    <img src={logo_text} alt="logo-text" className="logo-text" />
                </Link>
                <div className="actions">
                    <Link to="/login">Se connecter</Link>
                    <Link to="/register">S'inscrire</Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                <section className="search-and-image-section">
                    {/* Image à gauche */}
                    <div className="left-image">
                        <img src={escape1} alt="Escape Event" className="escape-image"/>
                    </div>

                    {/* Formulaire de recherche */}
                    <div className="search-container">
                        {showPopup && (
                            <motion.div
                                className="popup-container"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                    duration: 0.8, // Rendre l'animation plus rapide (en secondes)
                                    ease: "easeInOut", // Utiliser une courbe d'accélération/décélération standard
                                }}
                            >
                                <EventSearchPopup onSearch={fetchEvents} />
                            </motion.div>
                        )}

                    </div>


                    {/* Image à droite */}
                    <div className="right-image">
                        <img src={monument1} alt="Monument" className="monument-image"/>
                    </div>
                </section>

                {/* Résultats affichés uniquement après la recherche */}
                {showResults && (
                    <section className="results">
                        <h2>Résultats de la recherche</h2>
                        {events.length > 0 ? (
                            <div className="events-list">
                                {events.map((event) => (
                                    <div key={event.id} className="event-item">
                                        <h3>{event.titre}</h3>
                                        <p>{event.description}</p>
                                        <p>
                                            {event.prix}€ - {event.nb_places} places disponibles
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>Aucun événement trouvé</p>
                        )}
                    </section>
                )}
            </main>
        </div>
    );
};

export default HomeView;

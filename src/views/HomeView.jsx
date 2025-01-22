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
import EventListView from "./EventListView";

const HomeView = () => {
    const [events, setEvents] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    const fetchEvents = async (filters) => {
        try {
            const queryParams = new URLSearchParams(filters).toString();
            const url = `${CONFIG.BASE_URL}monument_evenement?${queryParams}`;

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

            setEvents(transformedEvents);
            setShowResults(true);
        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => setShowPopup(true), 500);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="home-view">
            {!showResults ? (
                <>
                    <header className="home-header">
                        <Link to="/monuments" className="logo-container">
                            <img src={logo} alt="logo" className="logo"/>
                            <img src={logo_text} alt="logo-text" className="logo-text"/>
                        </Link>
                        <div className="actions">
                            <Link to="/login">Se connecter</Link>
                            <Link to="/register">S'inscrire</Link>
                        </div>
                    </header>

                    <main className="main-content">
                        {/* Section recherche */}
                        <section className="search-and-image-section">
                            <div className="left-image">
                                <img src={monument1} alt="Monument" className="monument-image"/>
                            </div>
                            <div className="search-container">
                                {showPopup && (
                                    <motion.div
                                        className="popup-container"
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ duration: 0.8, ease: "easeInOut" }}
                                        style={{ overflow: "visible" }} // Permettre le défilement
                                    >
                                        <EventSearchPopup onSearch={fetchEvents}/>
                                    </motion.div>
                                )}
                            </div>
                            <div className="right-image">
                                <img src={escape1} alt="Escape Event" className="escape-image"/>
                            </div>
                        </section>
                    </main>
                    {/* Section À propos placée en dehors de <main> */}
                    <section id="apropos" className="apropos-section">
                        <h1>À propos de Mona</h1>
                        <p>
                            Mona transforme la découverte des monuments historiques en une
                            expérience interactive. Que vous soyez visiteur, propriétaire de
                            monument ou prestataire d'événements, découvrez comment Mona peut
                            enrichir vos expériences culturelles.
                        </p>
                        <div className="user-types">
                            <div className="user-type">
                                <h2>Visiteurs</h2>
                                <p>
                                    Explorez des événements uniques organisés dans des monuments :
                                    visites guidées, escape games, projections, et plus encore.
                                </p>
                            </div>
                            <div className="user-type">
                                <h2>Propriétaires de monuments</h2>
                                <p>
                                    Mettez en avant votre patrimoine, proposez des événements,
                                    et attirez de nouveaux visiteurs grâce à Mona.
                                </p>
                            </div>
                            <div className="user-type">
                                <h2>Prestataires d'événements</h2>
                                <p>
                                    Collaborez avec des monuments historiques pour créer des
                                    expériences inoubliables et culturelles.
                                </p>
                            </div>
                        </div>
                        <div className="call-to-action">
                            <Link to="/register" className="boutton-pas-discret">
                                Rejoignez-nous dès maintenant !
                            </Link>
                        </div>
                    </section>
                </>
            ) : (
                <EventListView given_events={events}/>
            )}
        </div>
    );

};

export default HomeView;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import monument1 from "../assets/monument1.jpg";
import escape1 from "../assets/escape.jpg";
import logo from "../data/logo.png";
import logo_text from "../data/TexteMona.png";
import EventSearchPopup from "../components/pop-up/EventSearchPopup"; // Import du composant
import "../css/HomeView.css";

const HomeView = () => {
    const [events, setEvents] = useState([]); // Stocker les résultats
    const [showResults, setShowResults] = useState(false); // Gérer l'affichage des résultats

    const fetchEvents = async (filters) => {
        try {
            const response = await fetch("http://localhost:8ss000/api/evenements", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(filters),
            });
            const data = await response.json();
            setEvents(data);
            setShowResults(true); // Afficher les résultats une fois la recherche effectuée
        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };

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
                {/* Section Recherche d'événements et images */}
                <section className="search-and-image-section">
                    {/* Image à gauche */}
                    <div className="left-image">
                        <img src={escape1} alt="Escape Event" className="escape-image" />
                    </div>

                    {/* Formulaire de recherche */}
                    <div className="search-container">
                        <EventSearchPopup onSearch={fetchEvents} />
                    </div>

                    {/* Image à droite */}
                    <div className="right-image">
                        <img src={monument1} alt="Monument" className="monument-image" />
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

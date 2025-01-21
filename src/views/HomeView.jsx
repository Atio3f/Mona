import React, { useState } from "react";
import { Link } from "react-router-dom";
import monument1 from "../assets/monument1.jpg";
import logo from "../data/logo.png";
import logo_text from "../data/TexteMona.png";
import EventSearchPopup from "../components/pop-up/EventSearchPopup"; // Import du composant
import "../css/HomeView.css";



const HomeView = () => {
    const [events, setEvents] = useState([]);

    const fetchEvents = async (filters) => {
        try {
            const response = await fetch("http://localhost:8000/api/evenements", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(filters),
            });
            const data = await response.json();
            setEvents(data);
        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };

    return (
        <div className="home-view">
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
            <main>

                <div className="image-container">
                    <img src={monument1} alt="Monument" className="background-image" />
                </div>

                {/* EventSearchPopup centré sous le header */}
                <EventSearchPopup onSearch={fetchEvents} />

                <section className="results">
                    {events.length > 0 ? (
                        events.map((event) => (
                            <div key={event.id} className="event-item">
                                <h3>{event.titre}</h3>
                                <p>{event.description}</p>
                                <p>
                                    {event.prix}€ - {event.nb_places} places disponibles
                                </p>
                            </div>
                        ))
                    ) : (
                        <p>Aucun événement trouvé</p>
                    )}
                </section>
            </main>
        </div>
    );
};

export default HomeView;
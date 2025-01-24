import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Evenement from "../models/Evenement";
import EvenementCard from "../components/EvenementCard";
import Utilisateur from "../models/Utilisateur";
import "../css/event.css";

const EventListView = ({ given_events, onBack }) => {
    const [events, setEvents] = useState({});
    const [creators, setCreators] = useState({});
    const [loading, setLoading] = useState(true);
    const [pages, setPages] = useState({});
    const navigate = useNavigate();

    const itemsPerPage = 10;

    const loadEventsByCategory = async (category, page) => {
        try {
            setLoading(true);
            const newEvents = await Evenement.fetchByCategory(category, itemsPerPage, page);

            setEvents((prevEvents) => ({
                ...prevEvents,
                [category]: [...(prevEvents[category] || []), ...newEvents.filter((event) => new Date(event.date_debut) >= new Date())],
            }));

            const newCreators = {};
            await Promise.all(
                newEvents.map(async (event) => {
                    const user = await Utilisateur.fetchById(event.id_user);
                    newCreators[event.id] = user[0];
                })
            );
            setCreators((prevCreators) => ({ ...prevCreators, ...newCreators }));

            // Mettre à jour la page actuelle pour cette catégorie
            setPages((prevPages) => ({
                ...prevPages,
                [category]: page,
            }));
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const initializeData = async () => {
            if (!given_events) {
                const categories = await Evenement.fetchCategories();
                console.log(categories);
                await Promise.all(
                    categories.map((category) =>
                        loadEventsByCategory(category, 1)
                    )
                );
            } else {
                const grouped = given_events.reduce((acc, event) => {
                    if (!acc[event.type_evenement]) acc[event.type_evenement] = [];
                    acc[event.type_evenement].push(event);
                    return acc;
                }, {});
                setEvents(grouped);
            }
        };
        initializeData();
    }, [given_events]);

    if (loading && Object.keys(events).length === 0)
        return <div>Chargement des événements...</div>;

    /*const groupedEvents = events.reduce((acc, event) => {
        if (!acc[event.type_evenement]) acc[event.type_evenement] = [];
        acc[event.type_evenement].push(event);
        return acc;
    }, {});*/

    return (
        <div className="event-view">
            <button className="back-button-event" onClick={onBack}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
                    <path d="m142-480 294 294q15 15 14.5 35T435-116q-15 15-35 15t-35-15L57-423q-12-12-18-27t-6-30q0-15 6-30t18-27l308-308q15-15 35.5-14.5T436-844q15 15 15 35t-15 35L142-480Z"/>
                </svg>
            </button>
            <div className="events">
                {Object.keys(events).map((category) => (
                    <div key={category} className="category">
                        <div className="category-header">
                            <h2 className="category-title">{category}</h2>
                        </div>
                        <div className='category-content'>
                            <div className="event-list">
                                {events[category].map((event) => (
                                    <EvenementCard
                                        key={event.id}
                                        event={event}
                                        user={creators[event.id] || null}
                                    />
                                ))}
                            </div>
                            <button
                                className="load-more-button"
                                onClick={() =>
                                    loadEventsByCategory(category, (pages[category] || 1) + 1)
                                }
                                disabled={loading}
                            >
                                {loading ? "Chargement..." : "Charger plus"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="calendar-button-container">
                <button
                    className="calendar-button-fixed"
                    onClick={() => navigate('/calendar')}
                >
                    Voir le calendrier
                </button>
            </div>
        </div>
    );
};



export default EventListView;

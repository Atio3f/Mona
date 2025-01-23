import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import de useNavigate
import Evenement from "../models/Evenement";
import EvenementCard from '../components/EvenementCard';
import Utilisateur from "../models/Utilisateur";
import '../css/event.css';

const EventListView = ({ given_events, onBack }) => { // Ajout de `onBack` en props
    const [events, setEvents] = useState([]);
    const [creators, setCreators] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const initialize_data = async (data) => {
            try {
                const currentDate = new Date();
                setEvents(data.filter(((event) => new Date(event.date_debut) >= currentDate)));

                const creators = {};
                await Promise.all(
                    data.map(async (event) => {
                        const user = await Utilisateur.fetchById(event.id_user);
                        creators[event.id] = user[0];
                    })
                );

                setCreators(creators);
            } catch (error) {
                console.error("Erreur lors de l'initialisation des données :", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchData = async () => {
            try {
                if (!given_events) {
                    const allEvents = await Evenement.fetchAll();
                    await initialize_data(allEvents);
                } else
                    await initialize_data(given_events);
            } catch (error) {
                console.error("Erreur lors de la récupération des événements :", error);
                setLoading(false);
            }
        };

        fetchData();
    }, [given_events]);

    if (loading)
        return <div>Chargement des événements...</div>;

    const groupedEvents = events.reduce((acc, event) => {
        if (!acc[event.type_evenement])
            acc[event.type_evenement] = [];
        acc[event.type_evenement].push(event);
        return acc;
    }, {});

    return (
        <div className="event-view">
            <button className="back-button-event" onClick={onBack}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
                    <path d="m142-480 294 294q15 15 14.5 35T435-116q-15 15-35 15t-35-15L57-423q-12-12-18-27t-6-30q0-15 6-30t18-27l308-308q15-15 35.5-14.5T436-844q15 15 15 35t-15 35L142-480Z"/>
                </svg>
            </button>
            <div className="events">
                {Object.keys(groupedEvents).map((category) => (
                    <div key={category} className="category">
                        <div className="category-header">
                            <h2 className="category-title">{category}</h2>
                        </div>
                        <div className="event-list">
                            {groupedEvents[category].map((event) => (
                                <EvenementCard
                                    key={event.id}
                                    event={event}
                                    user={creators[event.id] || null}
                                />
                            ))}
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
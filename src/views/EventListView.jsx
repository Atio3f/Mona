import React, { useEffect, useState } from 'react';
import Evenement from "../models/Evenement";
import EvenementCard from '../components/EvenementCard';
import Utilisateur from "../models/Utilisateur";
import '../css/event.css';

const EventListView = ({given_events} = null) => {
    const [events   , setEvents] = useState([]);
    const [creators    , setCreators] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initialize_data = async (data) => {
            try {
                setEvents(data);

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
        }
        const fetchData = async () => {
            try {
                if (!given_events) {
                    const allEvents = await Evenement.fetchAll();
                    await initialize_data(allEvents);
                } else await initialize_data(given_events);
            } catch (error) {
                console.error("Erreur lors de la récupération des événements :", error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading)
        return <div>Chargement des événements...</div>;

    const groupedEvents = events.reduce((acc, event) => {
        if (!acc[event.type_evenement])
            acc[event.type_evenement] = [];
        acc[event.type_evenement].push(event);
        return acc;
    }, {});

    return (
        <div>
            {Object.keys(groupedEvents).map(category => (
                <div key={category} className="category">
                    <h2>{category}</h2>
                    <div className="event-list">
                        {groupedEvents[category].map(event => (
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
    );
}

export default EventListView;

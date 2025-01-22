import React, { useEffect, useState } from 'react';
import Evenement from "../models/Evenement";
import EvenementCard from '../components/EvenementCard';
import '../css/event.css';
import Utilisateur from "../models/Utilisateur";

const EventListView = ({given_events} = null) => {
    const [events   , setEvents] = useState([]);
    const [creators    , setCreators] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEvents() {
            const data = await Evenement.fetchAll();
            setEvents(data);

            const creators = {};
            await Promise.all(data.map(async (event) => {
                const user = await Utilisateur.fetchById(event.id_user);
                creators[event.id] = user[0];
            }));
            setCreators(creators);
            setLoading(false);
        }
        if (!given_events) {
            fetchEvents();
        } else setEvents(given_events);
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

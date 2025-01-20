import React, { useEffect, useState } from 'react';
import Evenement from "../models/Evenement";
import EvenementCard from '../components/EvenementCard';
import '../css/event.css';
import Utilisateur from "../models/Utilisateur";

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [creators, setCreators] = useState([]);

    useEffect(() => {
        async function fetchEvents() {
            const data = await Evenement.fetchAll();
            console.log(data);
            setEvents(data);
            console.log(events);
            const creators = {};
            await Promise.all(events.map(async (event) => {
                console.log(event.id_user);
                creators[event.id] = await Utilisateur.fetchById(event.id_user);
            }));
            setCreators(creators);
        }
        fetchEvents();
    }, []);

    const groupedEvents = events.reduce((acc, event) => {
        if (!acc[event.category]) {
            acc[event.category] = [];
        }
        acc[event.category].push(event);
        return acc;
    }, {});

    return (
        <div>
            {Object.keys(groupedEvents).map(category => (
                <div key={category} className="category">
                    <h2>{category}</h2>
                    <div className="event-list">
                        {groupedEvents[category].map(event => (
                            <EvenementCard key={event.id} event={event} user={creators[event.id]} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default EventList;
import React, { useEffect, useState } from 'react';
import Evenement from "../models/Evenement";
import EvenementCard from '../components/EvenementCard';
import '../css/event.css';

const EventList = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        async function fetchEvents() {
            const fetchedEvents = await Evenement.fetchAll();
            setEvents(fetchedEvents);
        }
        fetchEvents();
    }, []);

    const groupedEvents = events.reduce((acc, event) => {
        const category = event.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(event);
        return acc;
    }, {});

    return (
        <div>
            {Object.keys(groupedEvents).map(category => (
                <div key={category} className="category">
                    <h2>{category}</h2>
                    <div className="event-list">
                        {groupedEvents[category].map(event => (
                            <EvenementCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default EventList;
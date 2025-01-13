import { useEffect, useState } from "react";
import Evenement from "../models/Evenement";
import Event from "../components/Event";

const EventList = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        async function fetchEvent() {
            try {
                setEvents(await Evenement.fetchAll());
            } catch (error) {
                console.error("Erreur lors du chargement des evenements :", error);
            }
        }
        fetchEvent();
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
        <div className="event-list">
            { Object.keys(groupedEvents).map(category => (
                <div key={ category } className="category">
                    <h2>{ category }</h2>
                    { groupedEvents[category].map(event => (
                        <Event key={event.id} event={event} />
                    )) }
                </div>
            )) }
        </div>
    );
};


export default EventList;
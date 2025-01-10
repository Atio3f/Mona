import React from 'react';
import '../css/CalendarComponent.css';

function CalendarComponent({ startDate, events }) {
    // Génère les 7 prochains jours à partir de la date sélectionnée
    const generateNext7Days = (startDate) => {
        const days = [];
        for (let i = 0; i < 7; i++) {
            const day = new Date(startDate);
            day.setDate(startDate.getDate() + i); // Ajout de jours en préservant le fuseau horaire local
            days.push(day);
        }
        return days;
    };

    const next7Days = generateNext7Days(startDate);

    return (
        <div className="week-view">
            {next7Days.map((day, index) => (
                <div
                    key={index}
                    className={`day-column ${index === 0 ? 'today-column' : ''}`}
                >
                    <h4>
                        {day.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </h4>
                    {events[day.toLocaleDateString('fr-CA')] ? (
                        events[day.toLocaleDateString('fr-CA')].map((event, i) => (
                            <div key={i} className="event-card">
                                <span className="event-time">{event.time}</span>
                                <span className="event-title">{event.title}</span>
                            </div>
                        ))
                    ) : (
                        <p className="no-events">Aucun événement</p>
                    )}
                </div>
            ))}
        </div>
    );
}

export default CalendarComponent;

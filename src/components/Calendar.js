import React, { useState, useEffect } from "react";
import events from "../data/events.json"; // Importer le JSON des événements
import "../css/Calendar.css";
import Header from "./Header";
import { useNavigate, Link } from "react-router-dom";
import logo from "../data/logo.png";

const Calendar = () => {
    const [weeklyEvents, setWeeklyEvents] = useState([]);
    const [currentWeek, setCurrentWeek] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date()); // Date actuelle
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    const navigate = useNavigate(); // Hook pour la navigation

    useEffect(() => {
        // Charger les données de l'utilisateur depuis la session
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        // Générer les jours de la semaine
        const days = [];
        for (let i = 0; i < 7; i++) {
            const day = new Date(selectedDate);
            day.setDate(selectedDate.getDate() + i);
            days.push(day);
        }
        setCurrentWeek(days);

        // Filtrer les événements pour la semaine actuelle
        const filteredEvents = events.filter((event) => {
            const eventDate = new Date(event.date);
            return eventDate >= days[0] && eventDate <= days[6];
        });

        setWeeklyEvents(filteredEvents);
    }, [selectedDate]);

    const renderEventsForDay = (date) => {
        const eventsForDay = weeklyEvents.filter((event) => {
            const eventDate = new Date(event.date);
            return (
                eventDate.getFullYear() === date.getFullYear() &&
                eventDate.getMonth() === date.getMonth() &&
                eventDate.getDate() === date.getDate()
            );
        });

        if (eventsForDay.length === 0) {
            return <div className="no-events">Aucun événement</div>;
        }

        return eventsForDay.map((event) => (
            <div key={event.id} className="event-card">
                <div className="event-time">
                    {event.start_time} - {event.end_time}
                </div>
                <div className="event-title">{event.title}</div>
            </div>
        ));
    };

    const handleListClick = () => {
        navigate("/home"); // Redirige vers la page /home
    };

    const changeMonth = (direction) => {
        const newDate = new Date(selectedDate);
        newDate.setMonth(selectedDate.getMonth() + direction);
        setSelectedDate(newDate);
    };

    const handleYearChange = (e) => {
        const newDate = new Date(selectedDate);
        newDate.setFullYear(parseInt(e.target.value));
        setSelectedDate(newDate);
    };

    const renderCalendar = () => {
        const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
        const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
        const calendarDays = [];

        for (let i = 1; i <= daysInMonth; i++) {
            const day = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i);
            calendarDays.push(
                <div
                    key={i}
                    className={`calendar-day ${
                        day.toDateString() === selectedDate.toDateString() ? "selected-day" : ""
                    }`}
                    onClick={() => setSelectedDate(day)} // Met à jour la date sélectionnée
                >
                    {i}
                </div>
            );
        }

        return calendarDays;
    };

    return (
        <div className="body-with-header">
            {/* Vérifie si un utilisateur est connecté pour afficher son nom dans le Header */}
            <Header username={currentUser ? currentUser.name : ""} onSearch={() => {}} />
            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
            </Link>
            <div className="calendar-container">
                <div className="calendar-layout">
                    {/* Menu latéral gauche */}
                    <div className="sidebar">
                        <div className="month-view">
                            <div className="date-navigation">
                                <button onClick={() => changeMonth(-1)} className="date-nav-button">{"<"}</button>
                                <h3 className="month-display">
                                    {selectedDate.toLocaleDateString("fr-FR", {
                                        month: "long",
                                    })}
                                </h3>
                                <button onClick={() => changeMonth(1)} className="date-nav-button">{">"}</button>
                                <select
                                    value={selectedDate.getFullYear()}
                                    onChange={handleYearChange}
                                    className="year-selector"
                                >
                                    {Array.from({ length: 10 }, (_, i) => {
                                        const year = new Date().getFullYear() - 5 + i;
                                        return (
                                            <option key={year} value={year}>
                                                {year}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                            <div className="calendar-grid">{renderCalendar()}</div>
                        </div>
                        <div className="links">
                            <a href="#">Événements à venir</a>
                            <a href="#">Mes réservations</a>
                            <a href="#">Mes abonnements</a>
                        </div>
                    </div>

                    {/* Vue hebdomadaire */}
                    <div className="week-view">
                        {currentWeek.map((day, index) => (
                            <div
                                key={index}
                                className={`day-column ${
                                    day.toDateString() === new Date().toDateString() ? "today-column" : ""
                                }`}
                            >
                                <h4>
                                    {day.toLocaleDateString("fr-FR", { weekday: "long" })}{" "}
                                    {day.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                                </h4>
                                {renderEventsForDay(day)}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="timeline-button-container">
                    <button className="timeline-button" onClick={handleListClick}>
                        Afficher la Liste
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Calendar;

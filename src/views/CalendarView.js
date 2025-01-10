import React, { useState, useEffect } from 'react';
import DateSelector from '../components/DateSelector';
import CalendarComponent from '../components/CalendarComponent';
import Evenement from '../models/Evenement';
import '../css/CalendarView.css';
import { Link, useNavigate } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";


function CalendarView() {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [events, setEvents] = useState({}); // État pour stocker les événements sous forme d'objet (clé = date)

    // Charger les événements depuis l'API au montage du composant
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const allEvents = await Evenement.fetchAll();
                const eventsByDate = allEvents.reduce((acc, event) => {
                    // Utilisation du fuseau horaire local pour créer la clé de date
                    const dateKey = new Date(event.date).toLocaleDateString('fr-CA'); // Format YYYY-MM-DD
                    if (!acc[dateKey]) {
                        acc[dateKey] = [];
                    }
                    acc[dateKey].push({
                        time: `${event.startTime} - ${event.endTime}`,
                        title: event.title,
                        description: event.description,
                    });
                    return acc;
                }, {});
                setEvents(eventsByDate);
            } catch (error) {
                console.error("Erreur lors de la récupération des événements :", error);
                alert("Impossible de charger les événements. Veuillez réessayer plus tard.");
            }
        };

        fetchEvents();
    }, []);

    // Gestion de la sélection d'un jour
    const handleDaySelect = (date) => {
        setSelectedDate(date);
    };
    

const handleBack = () => {
    // Naviguer vers la page de la frise chronologique
    navigate("/home");
};

    return (
        <div className="calendar-container">
            
            {/* Logo redirigeant vers la page d'accueil */}
            <Link to="/home" className="logo-container" onClick={handleBack}>
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>

            <div className="calendar-layout">
                <DateSelector onDaySelect={handleDaySelect} />
                <CalendarComponent startDate={selectedDate} events={events} />
            </div>
        </div>
    );
}

export default CalendarView;

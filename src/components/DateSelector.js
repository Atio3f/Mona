import React, { useState } from 'react';
import '../css/DateSelector.css';

function DateSelector({ onDaySelect }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const today = new Date(); // Date du jour actuel

    // Génère tous les jours du mois en cours
    const generateDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const days = [];

        for (let i = 1; i <= lastDay.getDate(); i++) {
            days.push(new Date(year, month, i));
        }

        return days;
    };

    // Gère la navigation entre les mois
    const handleMonthChange = (direction) => {
        setCurrentDate((prevDate) => new Date(prevDate.getFullYear(), prevDate.getMonth() + direction, 1));
    };

    // Gère la navigation entre les années
    const handleYearChange = (direction) => {
        setCurrentDate((prevDate) => new Date(prevDate.getFullYear() + direction, prevDate.getMonth(), 1));
    };

    // Gère la sélection d’un jour
    const handleDayClick = (day) => {
        onDaySelect(day); // Passe la date sélectionnée au parent
    };

    const days = generateDays();

    return (
        <div className="sidebar">
            <div className="date-navigation">
                <button className="date-nav-button" onClick={() => handleYearChange(-1)}>&lt;&lt;</button>
                <button className="date-nav-button" onClick={() => handleMonthChange(-1)}>&lt;</button>
                <span className="month-display">
                    {currentDate.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}
                </span>
                <button className="date-nav-button" onClick={() => handleMonthChange(1)}>&gt;</button>
                <button className="date-nav-button" onClick={() => handleYearChange(1)}>&gt;&gt;</button>
            </div>

            <div className="calendar-grid">
                {days.map((day) => {
                    const isToday =
                        day.getFullYear() === today.getFullYear() &&
                        day.getMonth() === today.getMonth() &&
                        day.getDate() === today.getDate();

                    return (
                        <div
                            key={day.getTime()}
                            className={`calendar-day ${isToday ? 'today' : ''}`}
                            onClick={() => handleDayClick(day)}
                        >
                            {day.getDate()}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default DateSelector;

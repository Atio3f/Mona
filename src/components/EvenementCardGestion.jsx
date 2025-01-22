import { useNavigate } from "react-router-dom";
import "../css/event.css"
import React from "react";
import { FaEdit, FaSearch, FaTrash } from "react-icons/fa";
import { AiOutlineMessage } from "react-icons/ai";

const EvenementCardGestion = ({ event, moment }) => {
    const navigate = useNavigate();

    function calcDiffDay(eventDate) {
        const event = new Date(eventDate);
        const current = new Date();
        const diffInMs = event - current;
        const y = moment === "histo" ? -1 : 1;
        return  y * Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
    }

    return (
        <div className="eventListe">
            <div className="event-image-container"><div className={"badgeEvent " + event.type_evenement ?? ""}>{event.type_evenement ?? "type non défini"}</div></div>
            {moment === "histo" ? 
                <span> { event.date_debut } ({calcDiffDay(event.date_debut) == 0 ? "aujourd'hui ": "il y a " + calcDiffDay(event.date_debut) + " jours"} ) </span> 
            : <span> { event.date_debut } (dans {calcDiffDay(event.date_debut ?? 0)} jours) </span> }
            <strong> { event.titre ?? "TITRE"} </strong>

            <div className="description">
                <span className="description-title">  </span>
                <textarea className="actual-description" rows="3" cols="15" readOnly>{ event.description }</textarea>
            </div>

            <div className="actions">
                
                <div className="icon-button">
                    <FaSearch className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Détails de l'évènement");
                    }}/>
                </div>
                <div className="icon-button">
                    <FaEdit className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Modification de l'évènement");
                    }}/>
                </div>
                <div className="icon-button">
                    <FaTrash className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Suppression de l'évènement");
                    }}/>
                </div>
            </div>
        </div>
    );
};

export default EvenementCardGestion;

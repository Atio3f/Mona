import { useNavigate } from "react-router-dom";
import "../css/event.css"
import React from "react";
import { FaEdit, FaSearch } from "react-icons/fa";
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

    console.log(moment);
    return (
        <div className="eventListe">
            <div className="event-image-container"><div className={"badgeEvent " + event.type_evenement ?? ""}>{event.type_evenement ?? "type non défini"}</div></div>
            {moment === "histo" ? 
                <span> { event.date_debut } (il y a) </span> 
            : <span> { event.date_debut } (dans {calcDiffDay(event.date_debut ?? 0)}jours) </span> }
            <strong> { event.title ?? "TITRE"} </strong>

            <div className="description">
                <span className="description-title">  </span>
                <p className="actual-description">{ event.description }</p>
            </div>

            <div className="actions">
                
                <div className="icon-button">
                    <FaSearch className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Favori marqué");
                    }}/>
                </div>
                <div className="icon-button">
                    <FaEdit className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Favori marqué");
                    }}/>
                </div>
                <div className="icon-button">
                    <AiOutlineMessage className="icon-button-presta" color="gray" onClick={(e) => {
                        e.stopPropagation();
                        console.log("Favori marqué");
                    }}/>
                </div>
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Favori marqué");
                    }}
                >
                    ❤️
                </button>
            </div>
        </div>
    );
};

export default EvenementCardGestion;

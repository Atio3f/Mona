import { useNavigate } from "react-router-dom";
import "../css/event.css"
import React from "react";

const EvenementCard = ({ event, user }) => {
    const navigate = useNavigate();

    console.log(user);
    return (
        <div className="event">
            <span> { event.id_user } organise </span>
            <strong> { event.title } </strong>
            <div className="creator">
                <img // photo profile du créateur
                    src=""
                    alt=""
                    className="creator-pp"
                />
                <p className="creator-name"></p>
            </div>

            <div className="description">
                <span className="description-title"> Description </span>
                <p className="actual-description">{ event.description }</p>
            </div>

            <div className="actions">
                <button
                    className="icon-button"
                    onClick={(e) => {
                        // add to basket
                    }}
                >
                    🛒
                </button>
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Ajouter à la liste des favoris");
                    }}
                >
                    ➕
                </button>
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

export default EvenementCard;

import React, {useContext, useEffect, useState} from "react";
import {Await, useNavigate} from "react-router-dom";
import "../css/event.css";
import {AuthContext} from "./AuthContext";
import Panier from "../models/Panier";

const EvenementCard = ({ event, user }) => {
    const navigate = useNavigate();
    const current_user = JSON.parse(sessionStorage.getItem("user"));

    if (!user || !event) return null;

    return (
        <div className="event-card">
            <span className="organizer">{user.nom} organise</span>
            <strong className="event-title">{event.titre}</strong>

            <div className="description">
                <span className="description-title">Description</span>
                <p className="actual-description">{event.description}</p>
            </div>

            <div className="actions">
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (!current_user) navigate("/login");
                        else
                            Panier.insertPanier({
                                id_evenement  : event.id,
                                id_monument   : event.id_monument,
                                id_utilisateur: current_user.id,
                                nb_tickets    : 1,
                                paye          : 0
                            })
                    }}
                >
                    🛒
                </button>
                <button
                    className="icon-button"
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                >
                    ❤️
                </button>
            </div>
        </div>
    );
};

export default EvenementCard;

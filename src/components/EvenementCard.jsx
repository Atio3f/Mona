import React, {useContext, useEffect, useState} from "react";
import {Await, useNavigate} from "react-router-dom";
import "../css/event.css";
import {AuthContext} from "./AuthContext";
import Panier from "../models/Panier";
import Utilisateur from "../models/Utilisateur";

const EvenementCard = ({ event,onClick }) => {
    const navigate = useNavigate();
    const [userEvent, setUser] = useState(null);
    const current_user = JSON.parse(sessionStorage.getItem("user"));

  useEffect(() => {
    const fetchUser = async () => {
      try {
        //console.log(event.id_user);
        const userEvent = await Utilisateur.fetchById(event.id_user);
        setUser(userEvent);
        //console.log(userEvent);
      }
      catch(error) {
        console.log(userEvent);
        console.log("Erreur fetchUser :" + error);
      }
      
    }
    fetchUser();
  }, [event]);
    
  const handleAjoutPanier = () => {
    if (!current_user) navigate("/login");
    else
      Panier.insertPanier({
        id_evenement: event.id,
        id_monument: event.id_monument,
        id_utilisateur: current_user.id,
        nb_tickets: 1,
        paye: 0,
      });
  }

    if (!userEvent || !event) return null;

    return (
        <div
          className="event-card"
          onClick={onClick}
        >
          <div className="event-image-container"><div className={"badgeEvent " + event.type_evenement ?? ""}>{event.type_evenement ?? "type non défini"}</div></div>

          <span className="organizer"></span>
          <strong className="event-title">{event.titre}</strong>
      
          <div className="description">
              <span className="description-title"> Description  </span>
              <textarea className="actual-description" rows="3" cols="15" value={ event.description } readOnly></textarea>
          </div>

          <div className="prix">
           <strong className="strongClass">Prix : </strong><p>{event.prix} €
          </p></div>
          <div className="actions" >
            <button className="actionsClick" onClick={(e) => {
              e.stopPropagation();
              handleAjoutPanier();
              }}>AJOUTER AU PANIER</button>
          </div>
          {/*<div className="actions">
            <button
              className="icon-button"
              onClick={(e) => {
                e.stopPropagation();
                if (!current_user) navigate("/login");
                else
                  Panier.insertPanier({
                    id_evenement: event.id,
                    id_monument: event.id_monument,
                    id_utilisateur: current_user.id,
                    nb_tickets: 1,
                    paye: 0,
                  });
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
          </div>*/}
        </div>
      );
      
};

export default EvenementCard;

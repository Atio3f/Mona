import React, { useState, useEffect } from "react";
import NegotiationEventBox from "../components/NegociationEventBox";
import "../css/Negociation.css";
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";
import Negociation from '../models/Negociation';

const NegotiationEventView = () => {
  const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
  const [eventId, setEventId] = useState(-1);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"));
        if (user) {
            setCurrentUser(user);
        }
    const eventId = JSON.parse(sessionStorage.getItem("eventId"));
      if (eventId) {
        setEventId(eventId);
      }
    console.log(eventId);
   
    fetchData();
    //console.log(negociations);
}, []);
  const fetchData = async () => {
    const eventId = 1;
    const negociations = await Negociation.getNegociationsForEvent(eventId);
    console.log("Négociations :", negociations);
  };

  const openChangeEvent = (event) => {
    console.log("ACCES openChangeEvent");
  };
  const handleBack = () => {};

  return (
    <div>
      <Link to="/home" className="logo-container" onClick={handleBack}>
        <img src={logo} alt="Logo du projet" className="project-logo" />
        <img src={texte} alt="Mona" className="app-title" />
      </Link>
      <h2>Echanges avec Prestataire62 pour nomEvenement le 12 janvier 2025</h2>
      <div className="espaceNegotiation">
        {/*negociations.map((nego) => (
          <div className="gridNegotiation">
           {
             <NegotiationEventBox
               username={currentUser ? currentUser.name : ""}
               openEditChange={openChangeEvent}
               opponentProposal={5}
               negociationInfos={nego}
             />
           }
          </div>
          ))*/}
        <div className="gridNegotiation">
          {
            <NegotiationEventBox
              username={currentUser ? currentUser.name : ""}
              openEditChange={openChangeEvent}
              opponentProposal={5}
            />
          }
        </div>
        <div className="gridNegotiation">
          {
            <NegotiationEventBox
              username={currentUser ? currentUser.name : ""}
              openEditChange={openChangeEvent}
            />
          }
        </div>
        <div className="gridNegotiation">
          {
            <NegotiationEventBox
              username={currentUser ? currentUser.name : ""}
              openEditChange={openChangeEvent}
            />
          }
        </div>
      </div>
    </div>
  );
};
export default NegotiationEventView;

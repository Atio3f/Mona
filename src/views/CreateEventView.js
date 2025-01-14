import React, {useState} from "react";
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";
import Evenement from "../models/Evenement";
import '../css/createEventView.css';

const  CreateEventView = () => {
    
    const [eventType, setEventType] = useState("aucun");
    const [difficEscape, setDifficEscape] = useState("");

    function createEvent(event) {
        event.preventDefault(); // Empêche le rechargement de la page
    
        const form = document.getElementById("formCreateEvent");
    
        const title = form.querySelector(".title").value;
        const description = form.querySelector(".description").value;
        const date = form.querySelector(".date").value;
        const startTime = form.querySelector(".start_time").value;
        const endTime = form.querySelector(".end_time").value;
        //const maxPlaces = parseInt(form.querySelector(".placesEvent").value, 10);
        const price = parseFloat(form.querySelector(".price").value);
    
        // Ajout d'identifiants fictifs pour `id`, `id_monument`, `responsible_user_id`, et `stateId`
        const id = 20; // Généralement assigné automatiquement par la base de données
        const id_monument = 1; // Exemple : lier à un monument existant
        const responsible_user_id = 2; // Exemple : utilisateur connecté
        const stateId = 1; // Exemple : état initial de l'événement (ex: brouillon)
        let attBonus = {};
        if(difficEscape != ""){
            attBonus["difficEscape"] = difficEscape;
        }

        const newEvent = new Evenement(
            id,
            title,
            date,
            startTime,
            endTime,
            id_monument,
            description,
            responsible_user_id,
            stateId,
            attBonus
        );
    
        console.log("Événement créé :", newEvent);
    }
    const eventTypeChange = () => {    
        setDifficEscape("");
        setEventType( document.getElementById("eventType").value);
    }
    const difficEscapeChange = () => {    
        setDifficEscape( document.getElementById("difficulteEscape").value);
    }

    return (
    <div className="creationEventCadre" >
        <Link to="/home" className="logo-container">
            <img src={logo} alt="Logo du projet" className="project-logo" />
            <img src={texte} alt="Mona" className="app-title" />
        </Link>
        <div>
            
            <h2>Nouvel évènement</h2>
            
                <form id="formCreateEvent" onSubmit={createEvent}>
                    <h2>Créer un Événement</h2>
                    <div id="formEvent">
                        <select id="eventType" className="eventType" name="eventType" onChange={eventTypeChange}>
                            <option value="aucun" defaultValue={true}>Choississez un type d'évènement</option>
                            <option value="EscapeGame">Escape Game</option>
                            <option value="ChasseTresor">Chasse au Trésor</option>
                            <option value="Theatre">Pièce de théâtre</option>
                            <option value="Autre">Autre</option>
                        </select>
                        <div>
                            {eventType =="EscapeGame" ? (
                                <select id="difficulteEscape"name="difficulteEscape"  onChange={difficEscapeChange}>
                                    <option value="débutant" defaultValue={true}>Débutant</option>
                                    <option value="intermédiaire">Intermédiaire</option>
                                    <option value="difficile">Difficile</option>
                                </select>
                            )
                            :(eventType =="ChasseTresor" ? (<></>) 
                            :(eventType =="Theatre" ? (<></>)
                            :eventType =="Autre" ? (<></>) 
                            : <></>) )
                            }
                        </div>
                        <input type="text" id="title" className="title" placeholder="Entrez le titre de l'événement" required  />

                        <textarea id="description" className="description" placeholder="Ajoutez une description" rows="4" required ></textarea>

                        <input type="date" id="date" className="date" required />

                        <input type="time" id="start-time" className="start_time" required />

                        <input type="time" id="end-time" className="end_time" required  />

                        <input type="number" id="placesEvent" className="max_places" min="1" placeholder="Entrez le nombre maximum de places" required />

                        <input type="number" id="price" className="price" min="0" step="0.01" placeholder="Entrez le prix par personne" required />
                        <br></br>
                        <button type="submit" >
                            Soumettre
                        </button>
                    
                </div>
                </form>
                <div>
                    <h4>Recommandation de monument correspondant aux critères : </h4>
                </div>
        </div>
    </div>);
}
export default CreateEventView;
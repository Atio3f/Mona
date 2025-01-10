import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";
import Evenement from "../models/Evenement";


const  CreateEventView = () => {


    function createEvent(event) {
        event.preventDefault(); // Empêche le rechargement de la page
    
        const form = document.getElementById("formCreateEvent");
    
        const title = form.querySelector(".title").value;
        const description = form.querySelector(".description").value;
        const date = form.querySelector(".date").value;
        const startTime = form.querySelector(".start_time").value;
        const endTime = form.querySelector(".end_time").value;
        const maxPlaces = parseInt(form.querySelector(".placesEvent").value, 10);
        const price = parseFloat(form.querySelector(".price").value);
    
        // Ajout d'identifiants fictifs pour `id`, `id_monument`, `responsible_user_id`, et `stateId`
        const id = 20; // Généralement assigné automatiquement par la base de données
        const id_monument = 1; // Exemple : lier à un monument existant
        const responsible_user_id = 2; // Exemple : utilisateur connecté
        const stateId = 1; // Exemple : état initial de l'événement (ex: brouillon)
    
        const newEvent = new Evenement(
            id,
            title,
            date,
            startTime,
            endTime,
            id_monument,
            description,
            responsible_user_id,
            stateId
        );
    
        console.log("Événement créé :", newEvent);
    }


    return (
    <div className="creationEventCadre" >
        <Link to="/home" className="logo-container">
            <img src={logo} alt="Logo du projet" className="project-logo" />
            <img src={texte} alt="Mona" className="app-title" />
        </Link>
        <div>
            
            <h2>Nouvel évènement</h2>
                <form id="formCreateEvent" onSubmit="createEvent(event)">
                    <h2>Créer un Événement</h2>
                    <label htmlFor="eventType">Type d'évènement</label>
                    
                    <select name="eventType" id="cars">
                        <option value="EscapeGame">Escape Game</option>
                        <option value="ChasseTresor">Chasse au Trésor</option>
                        <option value="Theatre">Pièce de théâtre</option>
                        <option value="Autre">Autre</option>
                    </select>

                    <label htmlFor="title">Titre de l'événement :</label>
                    <input type="text" id="title" className="title" placeholder="Entrez le titre de l'événement" required  />

                    <label htmlFor="description">Description :</label>
                    <textarea id="description" className="description" placeholder="Ajoutez une description" rows="4" required ></textarea>

                    <label htmlFor="date">Date :</label>
                    <input type="date" id="date" className="date" required />

                    <label htmlFor="start-time">Heure de démarrage :</label>
                    <input type="time" id="start-time" className="start_time" required />

                    <label htmlFor="end-time">Heure de fin :</label>
                    <input type="time" id="end-time" className="end_time" required  />

                    <label htmlFor="max-places">Nombre maximum de places :</label>
                    <input type="number" id="placesEvent" className="max_places" min="1" placeholder="Entrez le nombre maximum de places" required />

                    <label htmlFor="price">Prix par personne (€) :</label>
                    <input type="number" id="price" className="price" min="0" step="0.01" placeholder="Entrez le prix par personne" required />

                    <button type="submit" >
                        Soumettre
                    </button>
                </form>
                <div>
                    <h4>Recommandation de monument correspondant aux critères : </h4>
                </div>
        </div>
    </div>);
}
export default CreateEventView;
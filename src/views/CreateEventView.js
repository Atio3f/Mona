import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";
import Evenement from "../models/Evenement";
import '../css/createEventView.css';
import Monument from "../models/Monument";
import MonumentDetails from "./MonumentDetails";
import MonumentCard from "../components/MonumentCard";
import { RxReload } from "react-icons/rx";
import { ToastContainer, toast } from "react-toastify";
import CreateEventForm from "../components/pop-up/CreateEventForm";
import { IoAddCircleOutline } from "react-icons/io5";
import {FaEdit} from "react-icons/fa";
const  CreateEventView = () => {
    
    const [type_evenement, setEventType] = useState("aucun");
    const [difficEscape, setDifficEscape] = useState("");
    const [region, setRegion] = useState("aucun");
    const [departement, setDepartement] = useState("aucun");
    const [date, setDate] = useState("");
    const [selectedMonument, setSelectedMonument] = useState(null);
    const [filteredMonuments, setFilteredMonuments] = useState([]); // Monuments filtrés pour la recherche
    const [formulaireOpen, setFormOpen] = useState(false);
    const [dataForm, setDataForm] = useState({});
    const dicoRegionDepart = {
        "Auvergne-Rhône-Alpes": ["Ain", "Allier", "Ardèche", "Cantal", "Drôme", "Isère", "Loire", "Haute-Loire", "Puy-de-Dôme", "Rhône", "Savoie", "Haute-Savoie"],
        "Bourgogne-Franche-Comté": ["Côte-d'Or", "Doubs", "Jura", "Nièvre", "Haute-Saône", "Saône-et-Loire", "Yonne", "Territoire de Belfort"],
        "Bretagne": ["Côtes-d'Armor", "Finistère", "Ille-et-Vilaine", "Morbihan"],
        "Centre-Val de Loire": ["Cher", "Eure-et-Loir", "Indre", "Indre-et-Loire", "Loir-et-Cher", "Loiret"],
        "Corse": ["Corse-du-Sud", "Haute-Corse"],
        "Grand Est": ["Ardennes", "Aube", "Marne", "Haute-Marne", "Meurthe-et-Moselle", "Meuse", "Moselle", "Bas-Rhin", "Haut-Rhin", "Vosges"],
        "Hauts-de-France": ["Aisne", "Nord", "Oise", "Pas-de-Calais", "Somme"],
        "Île-de-France": ["Paris", "Seine-et-Marne", "Yvelines", "Essonne", "Hauts-de-Seine", "Seine-Saint-Denis", "Val-de-Marne", "Val-d'Oise"],
        "Normandie": ["Calvados", "Eure", "Manche", "Orne", "Seine-Maritime"],
        "Nouvelle-Aquitaine": ["Charente", "Charente-Maritime", "Corrèze", "Creuse", "Dordogne", "Gironde", "Landes", "Lot-et-Garonne", "Pyrénées-Atlantiques", "Deux-Sèvres", "Vienne", "Haute-Vienne"],
        "Occitanie": ["Ariège", "Aude", "Aveyron", "Gard", "Haute-Garonne", "Gers", "Hérault", "Lot", "Lozère", "Hautes-Pyrénées", "Pyrénées-Orientales", "Tarn", "Tarn-et-Garonne"],
        "Pays de la Loire": ["Loire-Atlantique", "Maine-et-Loire", "Mayenne", "Sarthe", "Vendée"],
        "Provence-Alpes-Côte d'Azur": ["Alpes-de-Haute-Provence", "Hautes-Alpes", "Alpes-Maritimes", "Bouches-du-Rhône", "Var", "Vaucluse"],
        "Guadeloupe": ["Guadeloupe"],
        "Martinique": ["Martinique"],
        "Guyane": ["Guyane"],
        "La Réunion": ["La Réunion"],
        "Mayotte": ["Mayotte"]
    };
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const textToDate = (event) => {

        const input = document.querySelector('.date');

        input.type = "date";
        input.value = date;
    }

    const dateToText = (event) => {
        setDate(document.querySelector('.date').value);
        const input = document.querySelector('.date');
        input.type = "text";
        const ajd = new Date();
        const strAjd = `${ajd.getFullYear()}-${String(ajd.getMonth() + 1).padStart(2, '0')}-${String(ajd.getDate()).padStart(2, '0')}`;
        if (input.value < strAjd) { //On vérifie si la date rentrée n'est pas antérieure à la date du jour
            console.log("ERROR");
            toast.error("Date rentrée déjà passée");
            input.value = '';
            setDate(strAjd); //On met la date du jour si jamais la date inscrite est antérieure à la date d'aujourd'hui
          } else {
            input.value = document.querySelector('.date').value != "" ? document.querySelector('.date').value.split('-').reverse().join('/') : "Date de l'évènement" ; //On met l'apercu de la date dans l'ordre JJ/MM/AAAA pour garder la cohérence avec celui de l'input(et la lisibilité)
          }
        console.log();
  
    }


    const handleChangeForm = () => {
        
        setFormOpen(true);
    }
   
    const type_evenementChange = () => {
        setEventType( document.getElementById("type_evenement").value);
    }
    const difficEscapeChange = () => {    
        setDifficEscape( document.getElementById("difficulteEscape").value);
    }
    const eventRegionChange = (event) => {
        const p =  event.target.value;
        setRegion(p);
            
            const departSelect = document.getElementById("eventDepartement");

            // Supprimer toutes les anciennes options
            departSelect.options.length = 0; 
            <option value="aucun" hidden>Région</option>

            // Ajouter les nouvelles options
            dicoRegionDepart[event.target.value].map((departement) => {
                let option = document.createElement("option");
                option.value = departement;
                option.text = departement;
                departSelect.add(option);
            });
            setDepartement(dicoRegionDepart[event.target.value][0]);//On affecte le 1er département par défaut
        
        
    }
    const eventDepartementChange = () => {
        setDepartement( document.getElementById("eventDepartement").value);
        showListMonuReco();
    }
    
    const handleBack = () => {
        // Revenir à la liste des monuments
        setSelectedMonument(null);
      };

    const handleMonumentClick = (monument) => {
        // Gérer le clic sur un monument pour afficher les détails
        setSelectedMonument(monument);
    };
    
    const showListMonuReco = () => {
        console.log(dataForm);
        if(Object.keys(dataForm).length !== 0){
            const fetchMonuments = async (places) => {
            try {
                const monuments = await Monument.fetchReco(departement, places, date);
                //setMonumentList(monuments);
                //setFilteredMonuments(monuments);
                //On va ensuite ajouter les différents aperçus des monuments proposés
            } catch (error) {
                console.error("Erreur lors du chargement des monuments :", error);
                alert("Une erreur est survenue lors du chargement des monuments.");
            }
            };
            fetchMonuments(document.getElementById("eventDepartement").value, document.getElementById("placesEvent").value, date);
        }else{
            toast.error("Veuillez remplir le formulaire avant.");
        }
        
      }

    const handleSaveNewEvent = (dataEvent) => {
        console.log(dataEvent);
        //setFormOpen(false); jsp si c'est nécessaire
        setDataForm(dataEvent);
        setFormOpen(false);
        try{
            Evenement.addEvent(dataEvent, user.id);
        }catch{
            toast.error("Erreur lors de la tentative d'ajout de l'évènement");
        }
        
    }

    return (
    <div className="creationEventCadre" >
        <div>
            <ToastContainer autoClose={3000} limit={1}/>
            {!formulaireOpen && 
                <IoAddCircleOutline className="addEvent" onClick={() => setFormOpen(true)}
                />}
                {formulaireOpen && <CreateEventForm
                                onSave={handleSaveNewEvent} 
                                onClose={() => setFormOpen(false)}
                                {...dataForm}
                                />}
                {Object.keys(dataForm).length !== 0 && (<div><FaEdit onClick={handleChangeForm}/></div>)}
                <form id="formCreateEvent" >
                   {/* <h2>Créer un Événement</h2>
                    <div id="formEvent">
                        <div className="formEvent p1">
                            <select id="type_evenement" className='type_evenement'  name="type_evenement"  onChange={type_evenementChange}>
                                <option value="aucun" hidden>Choississez un type d'évènement</option>
                                <option value="EscapeGame">Escape Game</option>
                                <option value="ChasseTresor">Chasse au Trésor</option>
                                <option value="Theatre">Pièce de théâtre</option>
                                <option value="Autre">Autre</option>
                            </select>
                            <div id="attributBonus">
                                {type_evenement =="EscapeGame" ? (
                                    <select id="difficulteEscape"name="difficulteEscape"  value={difficEscape} onChange={difficEscapeChange}>
                                        <option value="débutant" defaultValue={true}>Débutant</option>
                                        <option value="intermédiaire">Intermédiaire</option>
                                        <option value="difficile">Difficile</option>
                                    </select>
                                )
                                :(type_evenement =="ChasseTresor" ? (<></>) 
                                :(type_evenement =="Theatre" ? (<></>)
                                :type_evenement =="Autre" ? (<></>) 
                                : <></>) )
                                }
                            </div>
                            <input type="text" id="titleCreate" className="titleCreate" placeholder="Entrez le titre de l'événement" required  />

                            <textarea id="descriptionEvent" className="descriptionEvent" placeholder="Ajoutez une description" rows="4" required ></textarea>

                            <input type="text" onFocus={textToDate} onBlur={dateToText} id="date" className="date" placeholder="Date de l'évènement" required />

                            <input type="time" id="start-time" className="start_time" required />

                            <input type="time" id="end-time" className="end_time" required  />

                            <input type="number" id="placesEvent" className="placesEvent" min="1" placeholder="Entrez le nombre maximum de places" required />

                            <input type="number" id="price" className="price" min="0" step="0.01" placeholder="Entrez le prix par personne" required />
                            <br></br>
                        </div>
                        <div className="formEvent hidden p2">
                            
                        </div>
                        <button type="submit" >
                            Soumettre
                        </button>
                    
                </div>*/}
                <div >
                    <h4>Recommandation de monument correspondant aux critères : </h4>
                    <div className="createEventDepartement">
                        
                        <select id="eventRegion" className="eventRegion" name="eventRegion"  onChange={eventRegionChange}>
                            <option value="aucun" hidden>Région</option>
                            {Object.keys(dicoRegionDepart).map((region) => {
                                return <option key={region} value={region}>{region}</option>
                                })}
                        </select>
                        <select id="eventDepartement" className={region == "aucun" ? "hidden" : "visible"} name="eventDepartement"  onChange={eventDepartementChange}>
                            <option value="aucun" >Département</option>
                        </select>
                        <RxReload className="reloadSearchMonument" onClick={showListMonuReco}/>
                    </div>
                    <div id="GridMonument">
                        {/*selectedMonument ? (
                            // Afficher les détails d'un monument si un monument est sélectionné
                            <MonumentDetails monument={selectedMonument} onBack={handleBack} />
                            ) : (
                            <div className="scroll">
                                <div className="monument-grid">
                                {filteredMonuments.length > 0 ? (
                                    filteredMonuments.map((monument) => (
                                    <MonumentCard
                                        key={monument.id}
                                        monument={monument}
                                        onClick={() => handleMonumentClick(monument)}
                                    />
                                    ))
                                ) : (
                                    <>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <div className="flCard"></div>
                                    <p className="no-monuments-message no-display">Aucun monument trouvé.</p></>
                                )}
                                </div>
                            </div>
                            )*/}
                    </div>
                </div>
                </form>

        </div>
    </div>);
}
export default CreateEventView;
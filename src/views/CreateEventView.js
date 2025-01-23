import React, {useState, useEffect} from "react";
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
import ParcheminPopup from "../components/ParcheminPopup";
import { useNavigate } from "react-router-dom";

const  CreateEventView = () => {
    const navigate = useNavigate();
    const [region, setRegion] = useState("aucun");
    const [departement, setDepartement] = useState("aucun");
    const [selectedMonument, setSelectedMonument] = useState(null);
    const [filteredMonuments, setFilteredMonuments] = useState([]); // Monuments filtrés pour la recherche
    const [formulaireOpen, setFormOpen] = useState(true);
    const [dataForm, setDataForm] = useState({});
    const dicoRegionDepart = {
        "Auvergne-Rhône-Alpes": ["Ain", "Allier", "Ardèche", "Cantal", "Drôme", "Isère", "Loire", "Haute-Loire", "Puy-de-Dôme", "Rhône", "Savoie", "Haute-Savoie"],
        "Bourgogne-Franche-Comté": ["Saône-et-Loire", "Côte-d'Or", "Doubs", "Jura", "Nièvre", "Haute-Saône", "Yonne", "Territoire de Belfort"],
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
    const [showValidatePopup, setShowValidatePopup] = useState(false);
    const [monument, setMonumentActual] = useState(null);

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    
    }, []);

    //UseEffect servant à actualiser les monuments affichés lorsque le formulaire est modifié ou que le département indiqué change
    useEffect(() => {
        if(Object.keys(dataForm).length !== 0 & departement != null){
            showListMonuReco();
        }
    }, [dataForm, departement])

    const handleChangeForm = () => {
        
        setFormOpen(true);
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
            eventDepartementChange();
        
        
    }
    /**
     * Fonction appelé avec le select pour sélectionner les évènements
     */
    const eventDepartementChange = async() => {
        setDepartement( document.getElementById("eventDepartement").value);
    }
    
    const handleBack = () => {
        // Revenir à la liste des monuments
        setSelectedMonument(null);
      };

    const handleMonumentClick = (monument) => {
        // Gérer le clic sur un monument pour afficher les détails
        setSelectedMonument(monument);
    };
    
    /**
     * Gère la récupération depuis la base de données des monuments correspondants aux critères entrés par le prestataire
     * 
     * liste des monuments correspondants aux critères du prestataire pour son nouvel évènement
     * */
    const showListMonuReco = () => {
        if(Object.keys(dataForm).length !== 0){
            const fetchMonuments = async (places, date_debut, heure_debut, exterieur) => {
            try {
                //On utilise les données entrées par l'utilisateur pour sélectionner les monuments qui lui seront affichés
                setFilteredMonuments(await Monument.fetchReco(departement, places, date_debut, heure_debut, exterieur));
                //setFilteredMonuments(await Monument.fetchAll());  //Pour tester le rendu final
                console.log(filteredMonuments);
            } catch (error) {
                setFilteredMonuments([]);
                console.error("Erreur lors du chargement des monuments :", error);
            }
            };
            fetchMonuments(dataForm["nb_places"], dataForm["date_debut"], dataForm["heure_debut"], dataForm["exterieur"]);
        }else{
            toast.error("Veuillez remplir le formulaire avant.");
        }
    }



    const handleSaveDataNewEvent = (dataEvent) => {
        //console.log(dataEvent);
        setDataForm(dataEvent);
        setFormOpen(false);
        toast.info("Indiquez maintenant une région à cibler pour vos recherches.");
        
        
    }


    const handleSelectMonument = (monumentSelect) => {
        //console.log(monumentSelect);
        setMonumentActual(monumentSelect);
        handleValidateNewEventPopup();
    }
    
    const handleValidateNewEventPopup = () => {
        setShowValidatePopup(true);
    }

    const handleValidateNewEvent = () => {
        try{
            const resultat = Evenement.addEvent(dataForm, user.id, monument ?? -1);
            if(resultat){
                alert("Création de l'évènement réussie !");
                navigate("/myEvents");
            }else{
                alert("erreur lors de la création de l'évènement. Veuillez réessayer")
            }
        }catch{
            toast.error("Erreur lors de la tentative d'ajout de l'évènement");
        }
    }

    return (
    <div className="creationEventCadre" >
        <div>
            <ToastContainer autoClose={3000} limit={1} />
            {!formulaireOpen && Object.keys(dataForm).length === 0 && 
                <IoAddCircleOutline className="addEvent" onClick={() => setFormOpen(true)}
                />}
            {formulaireOpen && <CreateEventForm
                            onSave={handleSaveDataNewEvent} 
                            onClose={() => setFormOpen(false)}
                            dataForm={dataForm}
                            />}
            {Object.keys(dataForm).length !== 0 && !selectedMonument && (
                
                <div>
                    <FaEdit className="editMonument" onClick={handleChangeForm}/>
                </div>
            )}

           
                
            <div >
                <h4 className={Object.keys(dataForm).length !== 0 && !selectedMonument ? "" : "hidden"}>Recommandation de monument correspondant aux critères : </h4>
                
                <div className={`createEventDepartement ${Object.keys(dataForm).length !== 0 && !selectedMonument ? "" : "hidden"}`}>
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
                
                <div id="GridMonumentSelec">
                    { filteredMonuments && selectedMonument ? 
                        (<MonumentDetails monument={selectedMonument} onBack={handleBack} />) : (<></>)}
                    {!selectedMonument && Object.keys(dataForm).length !== 0 &&
                        <div className="scrollCreateEvent">
                            <div className="monument-grid">
                            {filteredMonuments.length > 0 ? (
                                filteredMonuments.map((monument) => (
                                <MonumentCard
                                    key={monument.id}
                                    monument={monument}
                                    onClick={() => handleMonumentClick(monument)}
                                    onSelect={(monument) => handleSelectMonument(monument)}
                                />
                                ))
                            ) : (
                                <>
                                        
                                    <p className="no-monuments-message">Aucun monument trouvé.</p>

                                    <div className={(region != "") ? "hidden" : ""}>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                        <div className="flCard"></div>
                                    </div>
                                </>
                            )}
                            </div>
                        </div>
                        }
                    </div>
                </div>
                <ParcheminPopup
                    isOpen={showValidatePopup}
                    title="Finalisation de création d'évènement"
                    content={
                    <div>
                        <p>Voulez-vous vraiment choisir ce monument pour finaliser la création ?</p>
                        <div className="popup-buttons">
                        <button className="confirm-button" onClick={handleValidateNewEvent}>
                            Oui
                        </button>
                        <button
                            className="cancel-button"
                            onClick={() => setShowValidatePopup(false)}
                        >
                            Non
                        </button>
                        </div>
                    </div>
                    }
                    onClose={() => setShowValidatePopup(false)}
                />
        </div>
    </div>);
}
export default CreateEventView;
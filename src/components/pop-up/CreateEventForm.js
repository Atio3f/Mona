import React, { useState, useRef } from "react";
import PropTypes from "prop-types";
import "../../css/CreateEventForm.css";
import { ToastContainer, toast } from "react-toastify";

const CreateEventForm = ({ onClose, onSave, dataForm }) => {
    const attributes = [
        { key: "titre", label: "Titre de l'évènement", type: "text", nom : "Titre"},
        { key: "date_debut", label: "Date de début", type: "date", nom : "Date début"},
        { key: "date_fin", label: "Date de fin", type: "date", nom : "Date fin"},
        { key: "heure_debut", label: "Heure de début", type: "time" , nom : "Heure début"},
        { key: "heure_fin", label: "Heure de fin", type: "time", nom : "Heure fin"},
        { key: "type_evenement", label: "Type d'évènement", type: "select", nom : "Activité"},
        { key: "description", label: "Description", type: "text", nom : "Description"},
        { key: "prix", label: "Prix(en €)", type: "number", nom : "Prix"},
        { key: "nb_places", label: "Nombre de places max", type: "number", nom : "Nbr places"},
        { key: "exterieur", label: "Activité extérieure?", type: "checkbox", nom : "Espace extérieur?"},
        { key: "finalise", label: "Finaliser  la création?", type: "checkbox", nom : ""}


        // Champs restants
    ];

    const [formData, setFormData] = useState(() => dataForm || {});
    const [currentIndex, setCurrentIndex] = useState(0);
    const inputRef = useRef(null); 

    const currentAttribute = attributes[currentIndex];

    //Gère le changement de valeur dans le formulaire à chaque fois que la valeur de l'input change
    const handleInputChange = (e) => {
        
        if(e.target.type == "checkbox"){
            const { name } = e.target;
            setFormData((prevData) => ({
                ...prevData,
                [name]: e.target.checked,
            }));
        }else{
            const { name } = e.target;
            setFormData((prevData) => ({
                ...prevData,
                [name]: e.target.value,
            }));
        }
        
       
    };

    //Gère le changement de valeur dans le formulaire à chaque fois que la valeur du select change
    const handleSelectChange = (e) => {
        const { name } = e.target;
            setFormData((prevData) => ({
                ...prevData,
                [name]: e.target.value,
            }));
    }

    /**
     * Permet d'aller à l'étape suivante du formulaire
     * Contient plusieurs vérifications en fonction du type et du nom de l'attribut affiché
     */
    const handleNext = () => {
        //console.log("TEST " + currentAttribute.key);
        console.log(formData);
        if (currentAttribute.type === "checkbox") {
            formData[currentAttribute.key] = formData[currentAttribute.key] || false;   //Pour ne pas avoir à cocher la case d'une checkbox pour pouvoir continuer le formulaire
        }

        if(formData[currentAttribute.key] || formData[currentAttribute.key] === false){
            //Vérification que la date entrée ne soit pas une date antérieure à la date du jour
            if(currentAttribute.key.includes("fin") ){
                if(currentAttribute.type === "date" && formData[currentAttribute.key] < formData[attributes[currentIndex-1].key]){
                    toast.warning("Veuillez rentrer une date cohérente avec la précédente");
                    //Change la valeur de la date entrée en la date de début de l'event si la date rentrée est inférieure à celle-ci
                    setFormData((prevData) => ({
                        ...prevData,
                        [currentAttribute.key]: formData[attributes[currentIndex-1].key], // Format YYYY-MM-DD
                    }));
                }else if(currentAttribute.type === "time" && formData["date_debut"] === formData["date_fin"] && formData[currentAttribute.key] < formData[attributes[currentIndex-1].key]){
                    toast.warning("Veuillez rentrer une heure cohérente avec la précédente");
                    //Change la valeur de l'heure entrée en l'heure de début de l'event si l'heure rentrée est inférieure à celle-ci
                    setFormData((prevData) => ({
                        ...prevData,
                        [currentAttribute.key]: formData[attributes[currentIndex-1].key],
                    }));
                } else{
                    setCurrentIndex(currentIndex + 1);
                    setTimeout(() => {
                        inputRef.current?.focus();  // Applique le focus après le changement d'index
                    }, 50);
                }
                
            }
            else if(currentAttribute.type === "date" && formData[currentAttribute.key] < new Date().toLocaleDateString("fr-CA")){
                toast.warning("Veuillez rentrer une date future");
                //Change la valeur de la date entrée en la date du jour si la date rentrée n'est pas valide
                setFormData((prevData) => ({
                    ...prevData,
                    [currentAttribute.key]: new Date().toLocaleDateString("fr-CA"), // Format YYYY-MM-DD
                }));
            }
            else if (currentIndex < attributes.length - 1) {
                if(currentAttribute.key.includes("debut") && !formData[attributes[currentIndex+1].key]){
                    setFormData((prevData) => ({
                        ...prevData,
                        [attributes[currentIndex+1].key]: formData[currentAttribute.key], // Format YYYY-MM-DD
                    }));
                }
                setCurrentIndex(currentIndex + 1);
                setTimeout(() => {
                    inputRef.current?.focus();  // Applique le focus après le changement d'index
                }, 50);
            }
        }  
        else{
            toast.warning("Veuillez rentrer une valeur");
        }
    };

    //Permet de revenir à l'étape précédente du formulaire
    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    //Gère l'enregistrement du formulaire dans la vue principale
    const handleSave = () => {
        if(formData["finalise"] == true){
            toast.dismiss();
            onSave(formData); // Envoi les données au parent
        }else{
            toast.error("Veuillez cocher pour finaliser");
        }
    };

    //Gère l'affichage des différents inputs/select du formulaire en fonction de l'attribut actuel pour créer un évènement en en affichant qu'un seul à la fois
    const renderField = () => {
        if(currentAttribute.type === "select"){
            return (<select
                        id="type_evenement"
                        className="type_evenement"
                        name="type_evenement"
                        onChange={handleSelectChange}
                    >
                        <option value="aucun" hidden>
                            Choisissez un type d'évènement
                        </option>
                        <option value="EscapeGame">Escape Game</option>
                        <option value="ChasseTresor">Chasse au Trésor</option>
                        <option value="Concert">Concert</option>
                        <option value="Diffusion">Diffusion</option>
                        <option value="Theatre">Pièce de théâtre</option>
                        <option value="Autre">Autre</option>
                    </select>)
        }else{
            return(
                <input
                    type={currentAttribute.type}
                    name={currentAttribute.key}
                    value={formData[currentAttribute.key] || ""}
                    ref={inputRef}
                    checked={(currentAttribute.type=="checkbox" ? formData[currentAttribute.key] || false : false)}
                    onChange={handleInputChange}
                    {...(currentAttribute.type === "number" ? { min: 1 } : {})}
                    required
            />)
        }
    };

    return (
        <div className="overlay-event">
            <ToastContainer autoClose={2000} limit={2}/>
            <div className="create-form-overlay-event">
                <div className="fondOverlayEvent"></div>
                <div className="popup-form-event">
                    <div className="popup-form-content-event">
                        <h3>Ajouter un nouvel évènement</h3>
                        <div className="field-container-event">
                            <label>{currentAttribute.label} :</label>
                            {renderField()}
                        </div>
                        <div className="navigation-buttons-event">
                            <button onClick={handlePrevious} disabled={currentIndex === 0}>
                                Précédent
                            </button>
                            {currentIndex !== 0  && (<p>{attributes[currentIndex-1].nom} : {attributes[currentIndex-1].type !== "checkbox" ? formData[attributes[currentIndex-1].key].slice(0,10) : formData[attributes[currentIndex-1].key]}
                                {typeof(formData[attributes[currentIndex-1].key])=="boolean" ? (formData[attributes[currentIndex-1].key] ? " OUI" : " NON") 
                                    : formData[attributes[currentIndex-1].key].length < 11 ? "" : ".."}</p>)}
                            {currentIndex < attributes.length - 1 ? (
                                <button onClick={handleNext}>Suivant</button>
                            ) : (
                                <button onClick={handleSave}>Enregistrer</button>
                            )}
                        </div>
                    </div>
                    <button className="close-button-event" onClick={onClose}>
                        X
                    </button>
                </div>
            </div>
        </div>
            );
            };

            CreateEventForm.propTypes = {
            onClose: PropTypes.func.isRequired,
            onSave: PropTypes.func.isRequired,
        };

            export default CreateEventForm;

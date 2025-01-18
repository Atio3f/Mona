import React, { useState } from "react";
import PropTypes from "prop-types";
import "../../css/CreateMonumentDetailsForm.css";
import { ToastContainer, toast } from "react-toastify";

const CreateEventForm = ({ onClose, onSave }) => {
    const attributes = [
        { key: "titre", label: "Titre de l'évènement", type: "text" },
        { key: "date_debut", label: "Date de début", type: "date" },
        { key: "date_fin", label: "Date de fin", type: "date" },
        { key: "heure_debut", label: "Heure de début", type: "time" },
        { key: "heure_fin", label: "Heure de fin", type: "time" },
        { key: "type_evenement", label: "Type d'évènement", type: "select" },
        { key: "description", label: "Description", type: "text" },
        { key: "prix", label: "Prix", type: "number" },
        { key: "nb_places", label: "Nombre de places max", type: "number" },
        { key: "exterieur", label: "Activité extérieure?", type: "checkbox" },
        { key: "finalise", label: "Finaliser  la création?", type: "checkbox"}


        // Champs restants
    ];

    const [formData, setFormData] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentAttribute = attributes[currentIndex];

    
    const handleInputChange = (e) => {
        
        const { name } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: e.target.value,
        }));
       
    };

    const handleSelectChange = (e) => {
        const { name } = e.target;
            setFormData((prevData) => ({
                ...prevData,
                [name]: e.target.value,
            }));
    }
    const handleNext = () => {
        console.log("TEST " + currentAttribute.key);
        console.log(formData);
        if(formData[currentAttribute.key]){
            if (currentIndex < attributes.length - 1) {
                setCurrentIndex(currentIndex + 1);
                if(currentAttribute.type=="checkbox" && !formData[currentAttribute]){
                    formData[currentAttribute] = false;
                }
            }}
        else{
            toast.error("Veuillez rentrer une valeur");
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSave = () => {
        console.log(currentAttribute);
        
        if(currentAttribute){
            onSave(formData); // Envoi les données au parent
        }else{
            toast.error("");
        }
    };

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
                        <option value="Theatre">Pièce de théâtre</option>
                        <option value="Autre">Autre</option>
                    </select>)
        }else{
            return(
                <input
                    type={currentAttribute.type}
                    name={currentAttribute.key}
                    value={formData[currentAttribute.key] || ""}
                    onChange={handleInputChange}
                    {...(currentAttribute.type === "number" ? { min: 1 } : {})}
                    required
            />)
        }
    };

    return (
        <div className="overlay">
            <ToastContainer autoClose={2000} limit={2}/>
            <div className="create-form-overlay">
                <div className="popup-form">
                    <div className="popup-form-content">
                        <h3>Ajouter un nouveau évènement</h3>
                        <div className="field-container">
                            <label>{currentAttribute.label} :</label>
                            {renderField()}
                        </div>
                        <div className="navigation-buttons">
                            <button onClick={handlePrevious} disabled={currentIndex === 0}>
                                Précédent
                            </button>
                            {currentIndex < attributes.length - 1 ? (
                                <button onClick={handleNext}>Suivant</button>
                            ) : (
                                <button onClick={handleSave}>Enregistrer</button>
                            )}
                        </div>
                    </div>
                    <button className="close-button" onClick={onClose}>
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

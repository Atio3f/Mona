import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";
import ParcheminPopup from "../ParcheminPopup";
import monumentAttributes from "../../data/monumentAttributes"; // Import des attributs

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = monumentAttributes;

    const [formData, setFormData] = useState({});
    const [fileData, setFileData] = useState(null); // Pour gérer le fichier PDF
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState(""); // URL pour afficher la prévisualisation du PDF
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [responseMessage, setResponseMessage] = useState(""); // Pour afficher le message du serveur
    const [isLoading, setIsLoading] = useState(false); // Pour indiquer le chargement

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        const utilisateurId = user?.id;
        if (!utilisateurId) {
            setResponseMessage("Utilisateur non authentifié. Veuillez vous connecter.");
            return;
        }

        const initialData = {};
        attributes.forEach((attr) => {
            initialData[attr.key] = ""; // Initialise tous les champs à une valeur vide
        });
        setFormData({ ...initialData, utilisateur_id: utilisateurId }); // Inclure utilisateur_id dans le formData
    }, [attributes]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
        if (name === "monument_id") handleSearch(value);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0]; // Récupère le fichier sélectionné
        setFileData(file); // Met à jour l'état local pour le fichier

        if (file) {
            const fileUrl = URL.createObjectURL(file); // Génère une URL pour la prévisualisation
            setPdfPreviewUrl(fileUrl);

            // Mettre à jour formData pour inclure le fichier sélectionné
            setFormData((prevData) => ({
                ...prevData,
                facture_pdf: file.name, // Stocke uniquement le nom du fichier pour visualisation
            }));
        } else {
            // Supprime la prévisualisation et le fichier si aucun fichier n'est sélectionné
            setPdfPreviewUrl("");
            setFileData(null);
            setFormData((prevData) => ({
                ...prevData,
                facture_pdf: "",
            }));
        }
    };



    const handleCheckboxChange = (key, option) => {
        setFormData((prevData) => {
            const currentValues = prevData[key] ? prevData[key].split(",") : [];
            const updatedValues = currentValues.includes(option)
                ? currentValues.filter((v) => v !== option)
                : [...currentValues, option];
            return {
                ...prevData,
                [key]: updatedValues.join(","),
            };
        });
    };

    const handleSearch = async (query) => {
        setSearchQuery(query);
        if (query.length > 2) {
            try {
                const results = await Monument.fetchByName(query.toLowerCase());
                setSearchResults(results);
            } catch (error) {
                console.error("Erreur lors de la recherche des monuments :", error);
            }
        } else {
            setSearchResults([]);
        }
    };

    const handleSave = async () => {
        if (!formData.monument_id || !formData.utilisateur_id) {
            setResponseMessage("Les champs 'Nom du Monument' et 'Utilisateur' sont obligatoires.");
            return;
        }

        const formDataToSend = new FormData();
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        if (fileData) {
            formDataToSend.append("facture_pdf", fileData); // Ajouter le fichier ici
        }

        setIsLoading(true);
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/add_details.php", {
                method: "POST",
                body: formDataToSend,
            });

            const result = await response.json();
            setIsLoading(false);

            if (response.ok && result.success) {
                setResponseMessage(result.message || "Données insérées avec succès.");
                setIsPopupOpen(true);
            } else {
                setResponseMessage(result.message || "Erreur lors de l'enregistrement des données.");
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Erreur réseau ou autre problème :", error);
            setResponseMessage("Une erreur s'est produite lors de la soumission des données.");
        }
    };



    const renderField = () => {
        const currentAttribute = attributes[currentIndex];
        return (
            <div className="field-container">
                <label htmlFor={currentAttribute.key}>{currentAttribute.label}</label>
                {currentAttribute.type === "search" && (
                    <div className="search-container">
                        <input
                            id={currentAttribute.key}
                            type="search"
                            name={currentAttribute.key}
                            value={searchQuery}
                            placeholder="Rechercher un monument"
                            onChange={handleInputChange}
                            required
                        />
                        <ul className="search-results">
                            {searchResults.map((monument) => (
                                <li
                                    key={monument.id}
                                    onClick={() => {
                                        setFormData((prev) => ({ ...prev, monument_id: monument.id }));
                                        setSearchQuery(monument.name);
                                        setSearchResults([]);
                                    }}
                                >
                                    {monument.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {(currentAttribute.type === "text" || currentAttribute.type === "number") && (
                    <input
                        id={currentAttribute.key}
                        type={currentAttribute.type}
                        name={currentAttribute.key}
                        value={formData[currentAttribute.key]}
                        placeholder={currentAttribute.label}
                        onChange={handleInputChange}
                        required
                    />
                )}
                {currentAttribute.type === "file" && (
                    <input
                        id={currentAttribute.key}
                        type="file"
                        name={currentAttribute.key}
                        onChange={handleFileChange} // Gère uniquement l'événement de changement
                        required
                    />
                )}
                {currentAttribute.type === "checkbox" && (
                    <div className="checkbox-group">
                        {currentAttribute.options.map((option) => (
                            <label key={option}>
                                <input
                                    type="checkbox"
                                    name={currentAttribute.key}
                                    checked={
                                        formData[currentAttribute.key]?.split(",").includes(option) || false
                                    }
                                    onChange={() => handleCheckboxChange(currentAttribute.key, option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                )}
            </div>
        );
    };


    return (
        <div className="overlay">
            <div className="popup-form2">
                <h3>Ajouter un nouveau monument</h3>
                {renderField()}
                {pdfPreviewUrl && (
                    <div>
                        <p>Prévisualisation du fichier PDF :</p>
                        <iframe src={pdfPreviewUrl} width="100%" height="300px"></iframe>
                    </div>
                )}
                <div className="navigation-buttons">
                    <button
                        onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                        disabled={currentIndex === 0}
                    >
                        Précédent
                    </button>
                    {currentIndex < attributes.length - 1 ? (
                        <button onClick={() => setCurrentIndex((prev) => prev + 1)}>Suivant</button>
                    ) : (
                        <button onClick={handleSave} disabled={isLoading}>
                            {isLoading ? "Enregistrement..." : "Enregistrer"}
                        </button>
                    )}
                </div>
                <p>{responseMessage}</p>
                <button className="close-button" onClick={onClose}>
                    X
                </button>
                {isPopupOpen && (
                    <ParcheminPopup
                        message="Données enregistrées avec succès !"
                        onClose={() => setIsPopupOpen(false)}
                    />
                )}
            </div>
        </div>
    );
};

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;

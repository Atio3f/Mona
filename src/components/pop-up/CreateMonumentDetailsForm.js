import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";
import ParcheminPopup from "../ParcheminPopup";
import monumentAttributes from "../../data/monumentAttributes"; // Import des attributs
import CONFIG from "../../config/config";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = monumentAttributes;

    const [formData, setFormData] = useState({});
    const [fileData, setFileData] = useState(null); // Pour gérer le fichier
    const [previewUrl, setPreviewUrl] = useState(""); // URL pour afficher la prévisualisation des fichiers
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
        attributes
            .filter((attr) => !["cree_le", "mis_a_jour_le"].includes(attr.key)) // Exclure les champs horodatés
            .forEach((attr) => {
                initialData[attr.key] = attr.type === "checkbox" ? [] : ""; // Initialise les valeurs
            });
        setFormData({ ...initialData, utilisateur_id: utilisateurId });
    }, [attributes]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
        if (name === "monument_id") handleSearch(value);
    };

    const handleFileChange = (e, attributeKey) => {
        const file = e.target.files[0];
        setFormData((prevData) => ({
            ...prevData,
            [attributeKey]: file,
        }));

        if (file) {
            const fileType = file.type;
            const fileUrl = URL.createObjectURL(file);

            if (fileType.startsWith("image/")) {
                setPreviewUrl(fileUrl); // Prévisualisation pour les images
            } else if (fileType === "application/pdf") {
                setPreviewUrl(fileUrl); // Prévisualisation pour les PDF
            }
        }
    };

    const handleCheckboxChange = (key, option) => {
        setFormData((prevData) => {
            const currentValues = prevData[key] || [];
            const updatedValues = currentValues.includes(option)
                ? currentValues.filter((v) => v !== option)
                : [...currentValues, option];
            return { ...prevData, [key]: updatedValues };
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

    const handleSelectMonument = (monument) => {
        setFormData((prevData) => ({
            ...prevData,
            monument_id: monument.id,
        }));
        setSearchQuery(monument.name);
        setSearchResults([]);
    };

    const handleSave = async () => {
        const formDataToSend = new FormData();
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        if (fileData) {
            formDataToSend.append("facture_pdf", fileData);
        }

        setIsLoading(true);
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details`, {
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

    const renderField = (attribute) => {
        if (attribute.key === "monument_id") {
            return (
                <div className="field-container" key={attribute.key}>
                    <label htmlFor={attribute.key}>{attribute.label}</label>
                    <input
                        id={attribute.key}
                        type="text"
                        name={attribute.key}
                        value={searchQuery}
                        placeholder="Rechercher un monument..."
                        onChange={handleInputChange}
                    />
                    {searchResults.length > 0 && (
                        <ul className="search-results">
                            {searchResults.map((monument) => (
                                <li
                                    key={monument.id}
                                    onClick={() => handleSelectMonument(monument)}
                                >
                                    {monument.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            );
        }

        if (attribute.type === "file") {
            return (
                <div className="field-container" key={attribute.key}>
                    <label htmlFor={attribute.key}>{attribute.label}</label>
                    <input
                        id={attribute.key}
                        type="file"
                        name={attribute.key}
                        accept={attribute.accept || "*"}
                        onChange={(e) => handleFileChange(e, attribute.key)}
                        required={attribute.required || false}
                    />
                </div>
            );
        }

        if (attribute.type === "textarea") {
            return (
                <div className="field-container" key={attribute.key}>
                    <label htmlFor={attribute.key}>{attribute.label}</label>
                    <textarea
                        id={attribute.key}
                        name={attribute.key}
                        value={formData[attribute.key]}
                        placeholder={attribute.label}
                        onChange={handleInputChange}
                        required
                    />
                </div>
            );
        }

        if (["text", "number", "date"].includes(attribute.type)) {
            return (
                <div className="field-container" key={attribute.key}>
                    <label htmlFor={attribute.key}>{attribute.label}</label>
                    <input
                        id={attribute.key}
                        type={attribute.type}
                        name={attribute.key}
                        value={formData[attribute.key]}
                        placeholder={attribute.label}
                        onChange={handleInputChange}
                        required={attribute.required || false}
                    />
                </div>
            );
        }

        if (attribute.type === "checkbox") {
            return (
                <div className="field-container" key={attribute.key}>
                    <label>{attribute.label}</label>
                    <div className="checkbox-group">
                        {attribute.options.map((option) => (
                            <label key={option}>
                                <input
                                    type="checkbox"
                                    name={attribute.key}
                                    checked={
                                        formData[attribute.key]?.includes(option) || false
                                    }
                                    onChange={() => handleCheckboxChange(attribute.key, option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            );
        }

        return null;
    };

    return (
        <div className="overlay">
            <div className="popup-form2">
                <h3>Ajouter un nouveau monument</h3>
                {attributes.map(renderField)}
                {previewUrl && (
                    <div>
                        <p>Prévisualisation :</p>
                        {previewUrl.endsWith(".pdf") ? (
                            <iframe src={previewUrl} width="100%" height="300px"></iframe>
                        ) : (
                            <img src={previewUrl} alt="Prévisualisation" width="100%" />
                        )}
                    </div>
                )}
                <button onClick={handleSave} disabled={isLoading}>
                    {isLoading ? "Enregistrement..." : "Enregistrer"}
                </button>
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

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument";
import "../../css/CreateMonumentDetailsForm.css";
import ParcheminPopup from "../ParcheminPopup";
import monumentAttributes from "../../data/monumentAttributes";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = monumentAttributes.filter(
        (attr) => !["cree_le", "mis_a_jour_le"].includes(attr.key)
    ); // Exclure les timestamps

    const [formData, setFormData] = useState({});
    const [imageFile, setImageFile] = useState(null); // Pour gérer l'image
    const [pdfFile, setPdfFile] = useState(null); // Pour gérer le fichier PDF
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState(""); // Prévisualisation PDF
    const [imagePreviewUrl, setImagePreviewUrl] = useState(""); // Prévisualisation Image
    const [responseMessage, setResponseMessage] = useState(""); // Message serveur
    const [isLoading, setIsLoading] = useState(false); // Indicateur de chargement
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    useEffect(() => {
        // Initialisation uniquement au montage du composant
        const user = JSON.parse(sessionStorage.getItem("user"));
        const utilisateurId = user?.id;

        if (!utilisateurId) {
            setResponseMessage("Utilisateur non authentifié. Veuillez vous connecter.");
            return;
        }

        const initialData = {};
        attributes.forEach((attr) => {
            initialData[attr.key] = ""; // Initialise tous les champs à vide
        });
        setFormData({ ...initialData, utilisateur_id: utilisateurId });
    }, []); // Retirer attributes de la dépendance

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleFileChange = (e, fieldKey) => {
        const file = e.target.files[0];

        if (fieldKey === "image_monument") {
            setImageFile(file);
            setImagePreviewUrl(file ? URL.createObjectURL(file) : "");
        } else if (fieldKey === "facture_pdf") {
            setPdfFile(file);
            setPdfPreviewUrl(file ? URL.createObjectURL(file) : "");
        }

        setFormData((prevData) => ({
            ...prevData,
            [fieldKey]: file?.name || "", // Stocke uniquement le nom du fichier
        }));
    };

    const handleCheckboxChange = (key, option) => {
        setFormData((prevData) => {
            const currentValues = prevData[key] ? prevData[key].split(",") : [];
            const updatedValues = currentValues.includes(option)
                ? currentValues.filter((v) => v !== option)
                : [...currentValues, option];
            return { ...prevData, [key]: updatedValues.join(",") };
        });
    };

    const handleSave = async () => {
        if (!formData.utilisateur_id) {
            setResponseMessage("Veuillez vous connecter pour continuer.");
            return;
        }

        const formDataToSend = new FormData();
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        if (imageFile) {
            formDataToSend.append("image_monument", imageFile);
        }
        if (pdfFile) {
            formDataToSend.append("facture_pdf", pdfFile);
        }

        setIsLoading(true);
        try {
            const response = await fetch("https://192.168.14.220/back/add_details.php", {
                method: "POST",
                body: formDataToSend,
            });
            const result = await response.json();
            setIsLoading(false);

            if (response.ok && result.success) {
                setResponseMessage(result.message || "Données enregistrées avec succès.");
                setIsPopupOpen(true);
            } else {
                setResponseMessage(result.message || "Erreur lors de l'enregistrement.");
            }
        } catch (error) {
            setIsLoading(false);
            setResponseMessage("Une erreur réseau s'est produite.");
        }
    };

    const renderField = (attribute) => {
        // Ignorer les champs gérés séparément
        if (["cree_le", "mis_a_jour_le", "image_monument", "facture_pdf"].includes(attribute.key)) {
            return null;
        }

        return (
            <div className="field-container" key={attribute.key}>
                <label htmlFor={attribute.key}>{attribute.label}</label>
                {!attribute.options && (
                    <input
                        id={attribute.key}
                        type="text"
                        name={attribute.key}
                        value={formData[attribute.key]}
                        placeholder={attribute.label}
                        onChange={handleInputChange}
                    />
                )}
                {attribute.options && (
                    <div className="checkbox-group">
                        {attribute.options.map((option) => (
                            <label key={option}>
                                <input
                                    type="checkbox"
                                    name={attribute.key}
                                    checked={
                                        formData[attribute.key]?.split(",").includes(option) || false
                                    }
                                    onChange={() => handleCheckboxChange(attribute.key, option)}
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
                {attributes.map(renderField)}

                <div className="field-container">
                    <label htmlFor="image_monument">Image du Monument</label>
                    <input
                        id="image_monument"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "image_monument")}
                    />
                    {imagePreviewUrl && <img src={imagePreviewUrl} alt="Prévisualisation" />}
                </div>

                <div className="field-container">
                    <label htmlFor="facture_pdf">Facture (PDF)</label>
                    <input
                        id="facture_pdf"
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleFileChange(e, "facture_pdf")}
                    />
                    {pdfPreviewUrl && (
                        <iframe src={pdfPreviewUrl} width="100%" height="300px"></iframe>
                    )}
                </div>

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

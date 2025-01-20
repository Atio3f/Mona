import CONFIG from "../../config/config";
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";
import ParcheminPopup from "../ParcheminPopup";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = [
        { key: "monument_id", label: "Nom du Monument", type: "search" },
        {
            key: "materiel_disponible",
            label: "Matériel Disponible",
            type: "checkbox",
            options: [
                "Scène",
                "Écran géant",
                "Éclairage",
                "Chaises",
                "Sonorisation",
                "Espace extérieur",
            ],
        },
        {
            key: "ressources_demandees",
            label: "Ressources Demandées",
            type: "checkbox",
            options: [
                "Groupes électrogènes",
                "Techniciens",
                "Vidéoprojecteurs",
                "Stands alimentaires",
                "WiFi",
                "Sécurité",
            ],
        },
        {
            key: "type_evenements_autorises",
            label: "Types d'Évènements Autorisés",
            type: "checkbox",
            options: [
                "Concerts",
                "Conférences",
                "Spectacles",
                "Foires",
                "Expositions",
                "Ateliers",
            ],
        },
        {
            key: "zones_accessibles",
            label: "Zones Accessibles",
            type: "checkbox",
            options: [
                "Esplanade centrale",
                "Jardins",
                "Terrasses",
                "Salles intérieures",
                "Parking",
                "Entrées principales",
            ],
        },
        {
            key: "connectivite_internet",
            label: "Connectivité Internet",
            type: "checkbox",
            options: ["WiFi", "Ethernet", "4G", "Pas de connexion"],
        },
        {
            key: "risque_environnemental",
            label: "Risque Environnemental",
            type: "checkbox",
            options: [
                "Risque météo",
                "Déchets plastiques",
                "Pollution sonore",
                "Émissions CO2",
                "Dégradation des sols",
            ],
        },
        { key: "repartition_budget", label: "Répartition du Budget", type: "text" },
        { key: "plan_activites", label: "Plan des Activités", type: "text" },
        { key: "contraintes_acoustiques", label: "Contraintes Acoustiques", type: "text" },
        { key: "capacite_maximale", label: "Capacité Maximale", type: "number" },
        { key: "disponibilite_stationnement", label: "Disponibilité du Stationnement", type: "number" },
        { key: "cout_par_heure", label: "Coût par Heure (€)", type: "number" },
        { key: "niveau_acces_infrastructures", label: "Niveau d'Accès aux Infrastructures", type: "text" },
        { key: "facture_pdf", label: "Facture d'eau ou d'électricité", type: "file" },
    ];

    const [formData, setFormData] = useState({});
    const [fileData, setFileData] = useState(null); // Stocke le fichier sélectionné
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState(""); // URL pour afficher le PDF
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false); // État pour afficher la popup

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        const initialData = {};
        attributes.forEach((attr) => {
            initialData[attr.key] = ""; // Initialise tous les champs à une valeur vide
        });

        if (user && user.id) {
            initialData.utilisateur_id = user.id;
        }

        setFormData(initialData);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (name === "monument_id") {
            handleSearch(value);
        }
    };

    const handleSubmit = async () => {
        const formDataToSend = new FormData();

        // Ajout des champs texte et des données structurées
        console.log("Préparation des données du formulaire...");
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key] || "");
            console.log(`Ajouté au formulaire : ${key} = ${formData[key]}`);
        });

        // Ajout du fichier PDF
        if (fileData) {
            console.log(`Ajout du fichier PDF : ${fileData.name}`);
            formDataToSend.append("facture_pdf", fileData);
        } else {
            console.error("Aucun fichier PDF sélectionné.");
            return;
        }

        // Validation des données avant envoi
        if (!formData.monument_id || !formData.utilisateur_id) {
            console.error("Les champs monument_id et utilisateur_id sont obligatoires.");
            return;
        }

        console.log("Données prêtes à être envoyées au serveur.");

        // Envoi des données au serveur
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/add_details.php", {
                method: "POST",
                body: formDataToSend, // Contient les champs et le fichier
            });

            if (response.ok) {
                const result = await response.json();
                console.log("Données soumises avec succès :", result);

                if (result.success) {
                    console.log("Fichier transféré et données insérées dans la base.");
                    setIsPopupOpen(true); // Affiche la popup de confirmation
                } else {
                    console.error("Erreur retournée par le serveur :", result.message);
                }
            } else {
                console.error(
                    `Erreur HTTP ${response.status}: ${response.statusText}. Veuillez vérifier l'API.`
                );
            }
        } catch (error) {
            console.error("Erreur réseau ou autre problème :", error);
        }
    };





    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFileData(file);

        if (file) {
            const fileUrl = URL.createObjectURL(file);
            setPdfPreviewUrl(fileUrl);
        } else {
            setPdfPreviewUrl("");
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
            setIsSearching(true);
            try {
                const results = await Monument.fetchByName(query.toLowerCase());
                setSearchResults(results);
            } catch (error) {
                console.error("Erreur lors de la recherche des monuments :", error);
            } finally {
                setIsSearching(false);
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

    const handleSave = () => {
        const completeData = { ...formData, facture_pdf: fileData };
        onSave(completeData); // Envoi des données au parent
        setIsPopupOpen(true); // Affiche la popup
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false); // Ferme la popup
        onClose(); // Ferme le formulaire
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
                            onChange={(e) => handleInputChange(e)}
                        />
                        {isSearching && <div className="loading">Recherche...</div>}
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
                )}
                {currentAttribute.type === "checkbox" && (
                    <div className="checkbox-group">
                        {currentAttribute.options.map((option) => (
                            <label key={option}>
                                <input
                                    type="checkbox"
                                    name={currentAttribute.key}
                                    checked={
                                        formData[currentAttribute.key]?.split(",").includes(option) ||
                                        false
                                    }
                                    onChange={() => handleCheckboxChange(currentAttribute.key, option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                )}
                {currentAttribute.type === "file" && (
                    <div className="file-section">
                        <div className="file-upload">
                            <label htmlFor={currentAttribute.key}>
                                Choisir un fichier PDF
                            </label>
                            <input
                                id={currentAttribute.key}
                                type="file"
                                name={currentAttribute.key}
                                accept="application/pdf"
                                onChange={handleFileChange}
                            />
                            {fileData && (
                                <div className="file-name">
                                    <p>{fileData.name}</p>
                                </div>
                            )}
                        </div>
                        {pdfPreviewUrl && (
                            <iframe
                                src={pdfPreviewUrl}
                                title="Aperçu du PDF"
                                className="pdf-preview"
                            />
                        )}
                    </div>
                )}
                {currentAttribute.type !== "search" &&
                    currentAttribute.type !== "checkbox" &&
                    currentAttribute.type !== "file" && (
                        <input
                            id={currentAttribute.key}
                            type={currentAttribute.type}
                            name={currentAttribute.key}
                            value={formData[currentAttribute.key] || ""}
                            onChange={handleInputChange}
                        />
                    )}
            </div>
        );
    };

    return (
        <div className="overlay">
            <div className="popup-form2">
                <div className="popup-form-content">
                    <h3>Ajouter un nouveau monument</h3>
                    <div className="field-container">{renderField()}</div>
                </div>
                <div className="navigation-buttons bottom-navigation">
                    <button onClick={() => setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0}>
                        Précédent
                    </button>
                    {currentIndex < attributes.length - 1 ? (
                        <button onClick={() => setCurrentIndex(currentIndex + 1)}>Suivant</button>
                    ) : (
                        <button onClick={handleSubmit}>Enregistrer</button>
                    )}

                </div>
                <button className="close-button" onClick={onClose}>
                    X
                </button>
            </div>
            {/* Popup de confirmation */}
            <ParcheminPopup
                isOpen={isPopupOpen}
                title="Confirmation"
                content="Votre demande a bien été enregistrée. Vous recevrez une réponse dans les plus brefs délais."
                onClose={handleClosePopup}
            />
        </div>
    );
};

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;
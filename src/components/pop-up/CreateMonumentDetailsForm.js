import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";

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
    ];

    const [formData, setFormData] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);

    // Initialiser les champs avec des valeurs vides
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

    const currentAttribute = attributes[currentIndex];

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
                const results = await Monument.fetchByName(query.toLowerCase()); // Envoi insensible à la casse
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

    const handleNext = () => {
        if (currentIndex < attributes.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSave = () => {
        onSave(formData); // Envoi des données au parent
    };

    const renderField = () => {
        if (currentAttribute.type === "search") {
            return (
                <div className="search-container" style={{ width: "100%" }}>
                    <input
                        type="search"
                        name={currentAttribute.key}
                        value={searchQuery}
                        placeholder="Rechercher un monument"
                        onChange={(e) => handleInputChange(e)}
                        style={{ width: "100%" }}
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
            );
        } else if (currentAttribute.type === "checkbox") {
            return (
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
            );
        }
        return (
            <input
                type={currentAttribute.type}
                name={currentAttribute.key}
                value={formData[currentAttribute.key] || ""}
                onChange={handleInputChange}
            />
        );
    };

    return (
        <div className="overlay">
            <div className="create-form-overlay">
                <div className="popup-form">
                    <div className="popup-form-content">
                        <h3>Ajouter un nouveau monument</h3>
                        <div className="field-container">
                            <label>{currentAttribute.label} :</label>
                            {renderField()}
                        </div>
                    </div>
                    <div className="navigation-buttons bottom-navigation">
                        <button onClick={handlePrevious} disabled={currentIndex === 0}>
                            Précédent
                        </button>
                        {currentIndex < attributes.length - 1 ? (
                            <button onClick={handleNext}>Suivant</button>
                        ) : (
                            <button onClick={handleSave}>Enregistrer</button>
                        )}
                    </div>
                    <button className="close-button" onClick={onClose}>
                        X
                    </button>
                </div>
            </div>
        </div>
    );
};

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;

import React, { useState } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = [
        { key: "monument_id", label: "ID du Monument", type: "search" },
        { key: "utilisateur_id", label: "ID de l'Utilisateur", type: "number" },
        // Ajoutez les champs restants ici
    ];

    const [formData, setFormData] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);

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

    const handleSearch = async (query) => {
        setSearchQuery(query);

        if (query.length > 2) { // Recherche uniquement si la requête est longue
            setIsSearching(true);
            try {
                const results = await Monument.fetchByName(query);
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
        setSearchResults([]); // Masquer les résultats une fois sélectionné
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
        onSave(formData); // Envoi les données au parent
    };

    const renderField = () => {
        if (currentAttribute.key === "monument_id") {
            return (
                <div className="search-container">
                    <input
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

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;

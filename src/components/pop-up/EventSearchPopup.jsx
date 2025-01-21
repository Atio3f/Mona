import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { GoLocation } from "react-icons/go";
import "../../css/EventSearchPopup.css";

const regionsFrance = [
    "Auvergne-Rhône-Alpes",
    "Bourgogne-Franche-Comté",
    "Bretagne",
    "Centre-Val de Loire",
    "Corse",
    "Grand Est",
    "Hauts-de-France",
    "Île-de-France",
    "Normandie",
    "Nouvelle-Aquitaine",
    "Occitanie",
    "Pays de la Loire",
    "Provence-Alpes-Côte d'Azur",
    "Guadeloupe",
    "Martinique",
    "Guyane",
    "La Réunion",
    "Mayotte",
];

const EventSearchPopup = ({
                              onSearch,
                              defaultFilters = {
                                  adresse: "",
                                  dateDebut: "",
                                  dateFin: "",
                                  prixMax: "",
                              },
                              placeholders = {
                                  adresse: "Rechercher une région",
                                  dateDebut: "Date de début",
                                  dateFin: "Date de fin",
                                  prixMax: "Prix maximum (€)",
                              },
                          }) => {
    const [filters, setFilters] = useState(defaultFilters);
    const [errors, setErrors] = useState({});
    const [suggestions, setSuggestions] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));

        // Filtrage dynamique des suggestions
        if (name === "adresse") {
            const searchValue = value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // Normalise pour ignorer les accents
            if (searchValue === "") {
                // Si le champ est vide, on vide les suggestions
                setSuggestions([]);
            } else {
                // Sinon, on filtre les suggestions sans sensibilité à la casse et aux accents
                const filteredSuggestions = regionsFrance.filter((region) =>
                    region
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .includes(searchValue)
                );
                setSuggestions(filteredSuggestions);
            }
        }
    };



    const handleSelectSuggestion = (region) => {
        setFilters((prev) => ({ ...prev, adresse: region }));
        setSuggestions([]); // Masquer les suggestions après sélection
    };

    const validateForm = () => {
        const newErrors = {};
        if (!filters.adresse) newErrors.adresse = "La région est requise.";
        if (!filters.dateDebut) newErrors.dateDebut = "La date de début est requise.";
        if (!filters.dateFin) newErrors.dateFin = "La date de fin est requise.";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        onSearch(filters); // Appelle la fonction pour effectuer la recherche avec les filtres
    };

    return (
        <div className="event-search-popup">
            <h2>Trouvez votre prochaine aventure</h2>
            <p>
                Explorez des événements dans toute la France, adaptés à vos envies.
            </p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Région</label>
                    <input
                        type="text"
                        name="adresse"
                        value={filters.adresse}
                        onChange={handleChange}
                        placeholder={placeholders.adresse}
                    />
                    {errors.adresse && <p className="error-text">{errors.adresse}</p>}
                    {/* Liste des suggestions */}
                    {suggestions.length > 0 && (
                        <ul className="suggestions-list">
                            {suggestions.map((region) => (
                                <li
                                    key={region}
                                    onClick={() => handleSelectSuggestion(region)}
                                    className="suggestion-item"
                                >
                                    <GoLocation className="location-icon" />
                                    {region}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="form-group">
                    <label>Date de début</label>
                    <input
                        type="date"
                        name="dateDebut"
                        value={filters.dateDebut}
                        onChange={handleChange}
                        placeholder={placeholders.dateDebut}
                    />
                    {errors.dateDebut && <p className="error-text">{errors.dateDebut}</p>}
                </div>
                <div className="form-group">
                    <label>Date de fin</label>
                    <input
                        type="date"
                        name="dateFin"
                        value={filters.dateFin}
                        onChange={handleChange}
                        placeholder={placeholders.dateFin}
                    />
                    {errors.dateFin && <p className="error-text">{errors.dateFin}</p>}
                </div>
                <div className="form-group">
                    <label>Prix maximum</label>
                    <input
                        type="number"
                        name="prixMax"
                        value={filters.prixMax}
                        onChange={handleChange}
                        placeholder={placeholders.prixMax}
                    />
                </div>
                <button type="submit" className="search-button">
                    <FaSearch /> Trouver des événements
                </button>
            </form>
        </div>
    );
};

export default EventSearchPopup;

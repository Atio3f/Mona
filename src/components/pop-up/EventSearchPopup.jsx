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
                                  region: "",
                                  date_debut: "",
                                  date_fin: "",
                                  prix: "",
                              },
                              placeholders = {
                                  region: "Rechercher une région",
                                  date_debut: "Date de début",
                                  date_fin: "Date de fin",
                                  prix: "Prix maximum (€)",
                              },
                          }) => {
    const [filters, setFilters] = useState(defaultFilters);
    const [errors, setErrors] = useState({});
    const [suggestions, setSuggestions] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));

        // Filtrage dynamique des suggestions
        if (name === "region") {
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
        setFilters((prev) => ({ ...prev, region: region }));
        setSuggestions([]); // Masquer les suggestions après sélection
    };

    const validateForm = () => {
        const newErrors = {};
        const { region, date_debut, date_fin, prix } = filters;

        // Vérifier qu'au moins un champ est rempli
        if (!region && !date_debut && !date_fin && !prix) {
            newErrors.global = "Veuillez remplir au moins un champ.";
        }

        // Vérifier que si une date est remplie, l'autre est également requise
        if (date_debut && !date_fin) {
            newErrors.date_fin = "Veuillez remplir la date de fin.";
        }
        if (date_fin && !date_debut) {
            newErrors.date_debut = "Veuillez remplir la date de début.";
        }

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
                {errors.global && <p className="error-text">{errors.global}</p>}
                <div className="form-group">
                    <label>Région</label>
                    <input
                        type="text"
                        name="region"
                        value={filters.region}
                        onChange={handleChange}
                        placeholder={placeholders.region}
                    />
                    {errors.region && <p className="error-text">{errors.region}</p>}
                    {/* Liste des suggestions */}
                    {suggestions.length > 0 && (
                        <ul className="suggestions-list">
                            {suggestions.map((region) => (
                                <li
                                    key={region}
                                    onClick={() => handleSelectSuggestion(region)}
                                    className="suggestion-item"
                                >
                                    <GoLocation className="location-icon"/>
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
                        name="date_debut"
                        value={filters.date_debut}
                        onChange={handleChange}
                        placeholder={placeholders.date_debut}
                    />
                    {errors.date_debut && <p className="error-text">{errors.date_debut}</p>}
                </div>
                <div className="form-group">
                    <label>Date de fin</label>
                    <input
                        type="date"
                        name="date_fin"
                        value={filters.date_fin}
                        onChange={handleChange}
                        placeholder={placeholders.date_fin}
                    />
                    {errors.date_fin && <p className="error-text">{errors.date_fin}</p>}
                </div>
                <div className="form-group">
                    <label>Prix maximum</label>
                    <input
                        type="number"
                        name="prix"
                        value={filters.prix}
                        onChange={handleChange}
                        placeholder={placeholders.prix}
                    />
                </div>
                <button type="submit" className="search-button">
                    <FaSearch/> Trouver des événements
                </button>
            </form>

        </div>
    );
};

export default EventSearchPopup;

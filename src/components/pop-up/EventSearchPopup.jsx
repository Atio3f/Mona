import React, { useState, useEffect } from "react";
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

const EventSearchPopup = ({ onSearch }) => {
    const [filters, setFilters] = useState({
        region: "",
        date_debut: "",
        date_fin: "",
        prix: "",
    });
    const [suggestions, setSuggestions] = useState([]);

    // Charger les données depuis le sessionStorage
    useEffect(() => {
        const storedFilters = sessionStorage.getItem("eventSearchFilters");
        if (storedFilters) {
            setFilters(JSON.parse(storedFilters));
        }
    }, []);

    // Mettre à jour le sessionStorage à chaque changement de filtre
    useEffect(() => {
        sessionStorage.setItem("eventSearchFilters", JSON.stringify(filters));
    }, [filters]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });

        if (name === "region") {
            const normalizedValue = value
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, ""); // Supprime les accents

            if (normalizedValue === "") {
                setSuggestions([]);
            } else {
                const filteredSuggestions = regionsFrance.filter((region) =>
                    region
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .includes(normalizedValue)
                );
                setSuggestions(filteredSuggestions);
            }
        }
    };

    const handleSelectSuggestion = (region) => {
        setFilters({ ...filters, region });
        setSuggestions([]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(filters);
    };

    return (
        <div className="event-search-popup">
            <h2>Trouvez votre prochaine aventure</h2>
            <p>Explorez des événements dans toute la France adaptés à vos envies.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Adresse</label>
                    <input
                        type="text"
                        name="region"
                        value={filters.region}
                        onChange={handleChange}
                        placeholder="N'importe où"
                    />
                    {suggestions.length > 0 && (
                        <ul className="suggestions-list">
                            {suggestions.map((region) => (
                                <li
                                    key={region}
                                    onClick={() => handleSelectSuggestion(region)}
                                    className="suggestion-item"
                                >
                                    <GoLocation className="location-icon" /> {region}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="form-group-row">
                    <div className="form-group">
                        <label>Arrivée</label>
                        <input
                            type="date"
                            name="date_debut"
                            value={filters.date_debut}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Départ</label>
                        <input
                            type="date"
                            name="date_fin"
                            value={filters.date_fin}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>Prix maximum (€)</label>
                    <input
                        type="number"
                        name="prix"
                        value={filters.prix}
                        onChange={handleChange}
                        placeholder="Entrez un montant"
                    />
                </div>
                <button type="submit" className="search-button">
                    <FaSearch /> Rechercher
                </button>
            </form>
        </div>
    );
};

export default EventSearchPopup;

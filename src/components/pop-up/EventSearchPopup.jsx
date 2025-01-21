import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "../../css/EventSearchPopup.css";

const EventSearchPopup = ({
                              onSearch,
                              defaultFilters = {
                                  adresse: "",
                                  dateDebut: "",
                                  dateFin: "",
                                  nbPlaces: 1,
                                  prixMax: "",
                              },
                              placeholders = {
                                  adresse: "N'importe où",
                                  dateDebut: "Date de début",
                                  dateFin: "Date de fin",
                                  nbPlaces: "Nombre de places",
                                  prixMax: "Prix maximum (€)",
                              }
                          }) => {
    const [filters, setFilters] = useState(defaultFilters);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!filters.adresse) newErrors.adresse = "L'adresse est requise.";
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
            <h2>Trouvez des événements</h2>
            <p>
                Découvrez des événements culturels uniques pour tous types de voyages.
            </p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Adresse</label>
                    <input
                        type="text"
                        name="adresse"
                        value={filters.adresse}
                        onChange={handleChange}
                        placeholder={placeholders.adresse}
                    />
                    {errors.adresse && <p className="error-text">{errors.adresse}</p>}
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
                    <label>Nombre de places</label>
                    <input
                        type="number"
                        name="nbPlaces"
                        value={filters.nbPlaces}
                        onChange={handleChange}
                        min="1"
                        placeholder={placeholders.nbPlaces}
                    />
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
                    <FaSearch /> Rechercher
                </button>
            </form>
        </div>
    );
};

export default EventSearchPopup;

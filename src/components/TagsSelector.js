import React from "react";
import PropTypes from "prop-types";
import "../css/TagsSelector.css";

const TagsSelector = ({ predefinedOptions, selectedOptions, onChange }) => {
    // Gère l'ajout ou la suppression d'un tag
    const toggleTag = (tag) => {
        if (selectedOptions.includes(tag)) {
            onChange(selectedOptions.filter((selected) => selected !== tag)); // Supprime le tag
        } else {
            onChange([...selectedOptions, tag]); // Ajoute le tag
        }
    };

    return (
        <div className="tags-selector">
            <div className="available-tags-container">
                {predefinedOptions.map((option) => (
                    <button
                        key={option}
                        className={`available-tag ${selectedOptions.includes(option) ? "selected" : ""}`}
                        onClick={() => toggleTag(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
};

TagsSelector.propTypes = {
    predefinedOptions: PropTypes.arrayOf(PropTypes.string).isRequired, // Liste des tags disponibles
    selectedOptions: PropTypes.arrayOf(PropTypes.string).isRequired, // Liste des tags sélectionnés
    onChange: PropTypes.func.isRequired, // Fonction pour mettre à jour les tags sélectionnés
};

export default TagsSelector;

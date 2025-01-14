import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "../css/TagsSelector.css"; // Ajoutez les styles nécessaires

const TagsSelector = ({ predefinedOptions, selectedOptions, onChange, initialInputValue = "" }) => {
    const [inputValue, setInputValue] = useState(initialInputValue); // Initialise le champ avec des données si fournies
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    useEffect(() => {
        setInputValue(initialInputValue); // Met à jour la valeur initiale lorsque `initialInputValue` change
    }, [initialInputValue]);

    // Ajoute un tag
    const handleAddTag = (option) => {
        if (!selectedOptions.includes(option)) {
            onChange([...selectedOptions, option]);
        }
        setInputValue(""); // Réinitialise le champ de recherche
    };

    // Supprime un tag et le met dans le champ input
    const handleRemoveTag = (option) => {
        onChange(selectedOptions.filter((tag) => tag !== option));
        setInputValue(option); // Met le tag supprimé dans le champ de saisie
    };

    // Filtre les options basées sur la saisie utilisateur
    const filteredOptions = predefinedOptions.filter(
        (option) =>
            !selectedOptions.includes(option) &&
            option.toLowerCase().includes(inputValue.toLowerCase())
    );

    return (
        <div className="tags-selector">
            <div
                className="tags-container"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
                {selectedOptions.map((tag) => (
                    <span key={tag} className="tag">
                        {tag}
                        <button
                            type="button"
                            className="remove-tag"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveTag(tag); // Supprime le tag et le place dans le champ input
                            }}
                        >
                            ×
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    placeholder="Ajouter..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsDropdownOpen(true);
                    }}
                />
            </div>
            {isDropdownOpen && (
                <ul className="dropdown">
                    {filteredOptions.map((option) => (
                        <li
                            key={option}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleAddTag(option);
                                setIsDropdownOpen(false);
                            }}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

TagsSelector.propTypes = {
    predefinedOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
    selectedOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
    onChange: PropTypes.func.isRequired,
    initialInputValue: PropTypes.string, // Valeur initiale du champ input (optionnelle)
};

export default TagsSelector;

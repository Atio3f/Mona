import React, { useState, useEffect } from "react";
import MonumentCard from "./MonumentCard";
import MonumentDetails from "./MonumentDetails"; // Nouveau composant
import "../css/MonumentGrid.css";
import Header from "./Header";
import monuments from "../data/monuments.json";
import {Link} from "react-router-dom";
import logo from "../data/logo.png";

const MonumentGrid = () => {
  const [filteredMonuments, setFilteredMonuments] = useState([]);
  const [monumentList, setMonumentList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonument, setSelectedMonument] = useState(null); // Nouveau état

  useEffect(() => {
    setMonumentList(monuments);
    setFilteredMonuments(monuments);
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term.trim()) {
      setFilteredMonuments(monumentList);
    } else {
      const filtered = monumentList.filter((monument) =>
          monument.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredMonuments(filtered);
    }
  };

  const handleMonumentClick = (monument) => {
    setSelectedMonument(monument); // Définit le monument cliqué
  };

  const handleBack = () => {
    setSelectedMonument(null); // Revient à la liste
  };

  return (
      <div className="monument-grid-page">
        <Header username="James" onSearch={handleSearch} />
        <Link to="/home" className="logo-container">
          <img src={logo} alt="Logo du projet" className="project-logo" />
        </Link>
        {selectedMonument ? (
            <MonumentDetails
                monument={selectedMonument}
                onBack={handleBack} // Bouton retour
            />
        ) : (
            <div className="monument-grid">
              {filteredMonuments.length > 0 ? (
                  filteredMonuments.map((monument) => (
                      <MonumentCard
                          key={monument.id}
                          monument={monument}
                          onClick={() => handleMonumentClick(monument)} // Ajoute un événement clic
                      />
                  ))
              ) : (
                  <p className="no-monuments-message">Aucun monument trouvé.</p>
              )}
            </div>
        )}
      </div>
  );
};

export default MonumentGrid;

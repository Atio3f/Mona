import React, { useState, useEffect } from "react";
import MonumentCard from "./MonumentCard"; // Assurez-vous que ce composant est bien créé
import SearchBar from "./SearchBar"; // Assurez-vous que ce composant est bien créé
import "../css/MonumentGrid.css"; // Importation du CSS
import Header from "./Header";
import monuments from "../data/monuments.json";


const MonumentGrid = () => {
  const [filteredMonuments, setFilteredMonuments] = useState([]);
  const [monumentList, setMonumentList] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // État pour le texte de recherche

  useEffect(() => {
    // Initialisez les données avec les monuments importés
    setMonumentList(monuments);
    setFilteredMonuments(monuments);
  }, []);

  // Fonction appelée par le Header pour mettre à jour la recherche
  const handleSearch = (term) => {
    setSearchTerm(term); // Mettez à jour l'état de recherche
    if (!term.trim()) {
      setFilteredMonuments(monumentList); // Si la recherche est vide, afficher tous les monuments
    } else {
      const filtered = monumentList.filter((monument) =>
        monument.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredMonuments(filtered);
    }
  };

  return (
    <div className="monument-grid-page">
      {/* Passez handleSearch comme prop à Header */}
      <Header username="James" onSearch={handleSearch} />
      <div className="monument-grid">
        {filteredMonuments.length > 0 ? (
          filteredMonuments.map((monument) => (
            <MonumentCard key={monument.id} monument={monument} />
          ))
        ) : (
          <p className="no-monuments-message">Aucun monument trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default MonumentGrid;


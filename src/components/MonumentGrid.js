import React, { useState, useEffect } from "react";
import MonumentCard from "./MonumentCard";
import MonumentDetails from "./MonumentDetails";
import "../css/MonumentGrid.css";
import Header from "./Header";
import monuments from "../data/monuments.json";
import { Link, useNavigate } from "react-router-dom"; // Importer useNavigate pour redirection
import logo from "../data/logo.png";

const MonumentGrid = () => {
  const [filteredMonuments, setFilteredMonuments] = useState([]);
  const [monumentList, setMonumentList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonument, setSelectedMonument] = useState(null);
  const navigate = useNavigate(); // Hook pour la navigation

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
    setSelectedMonument(monument);
  };

  const handleBack = () => {
    setSelectedMonument(null);
  };

  const handleTimelineClick = () => {
    navigate("/calendar"); // Redirige vers la page de la frise chronologique
  };

  return (
      <div className="monument-grid-page">
        <Header username="James" onSearch={handleSearch} />
        <Link to="/home" className="logo-container">
          <img src={logo} alt="Logo du projet" className="project-logo" />
        </Link>
        {selectedMonument ? (
            <MonumentDetails monument={selectedMonument} onBack={handleBack} />
        ) : (
            <div>
              <div className="monument-grid">
                {filteredMonuments.length > 0 ? (
                    filteredMonuments.map((monument) => (
                        <MonumentCard
                            key={monument.id}
                            monument={monument}
                            onClick={() => handleMonumentClick(monument)}
                        />
                    ))
                ) : (
                    <p className="no-monuments-message">Aucun monument trouvé.</p>
                )}
              </div>
              <div className="timeline-button-container">
                <button className="timeline-button" onClick={handleTimelineClick}>
                  Afficher le calendrier
                </button>
              </div>
            </div>
        )}
      </div>
  );
};

export default MonumentGrid;

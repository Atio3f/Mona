import React, { useState, useEffect } from "react";
import MonumentCard from "./MonumentCard";
import MonumentDetails from "./MonumentDetails";
import "../css/MonumentGrid.css";
import Header from "./Header";
import monuments from "../data/monuments.json";
import { Link, useNavigate } from "react-router-dom";
import logo from "../data/logo.png";

const MonumentGrid = () => {
  const [filteredMonuments, setFilteredMonuments] = useState([]); // Monuments filtrés pour la recherche
  const [monumentList, setMonumentList] = useState([]); // Liste complète des monuments
  const [searchTerm, setSearchTerm] = useState(""); // Terme de recherche
  const [selectedMonument, setSelectedMonument] = useState(null); // Monument sélectionné pour afficher les détails
  const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
  const navigate = useNavigate(); // Hook pour gérer la navigation

  const monumentsA = async (monumentsA) => {
   
    try {
        const response = await fetch('http://82.165.56.139/Mona/monuments.php');
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        console.log(response);
        const data = await response.json();
        console.log(data.data);
        if (data.success) {
            // Suppose the server sends back user details upon successful login
            setMonumentList(data.data);
            setFilteredMonuments(data.data);
            return data.data;
        } else {
            alert("Aucun monument trouvé.");
        }
    } catch (error) {
        console.error('There was an error with the login request:', error);
        alert("Une erreur est survenue. Veuillez réessayer.");
    }
};
  useEffect(() => {
    monumentsA();
    // Charger les monuments au démarrage
    
    // Vérifier si un utilisateur est connecté
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleSearch = (term) => {
    // Gérer la recherche
    setSearchTerm(term);
    if (!term.trim()) {
      setFilteredMonuments(monumentList); // Si aucun terme, afficher tous les monuments
    } else {
      const filtered = monumentList.filter((monument) =>
          monument.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredMonuments(filtered); // Mettre à jour les monuments filtrés
    }
  };

  const handleMonumentClick = (monument) => {
    // Gérer le clic sur un monument pour afficher les détails
    setSelectedMonument(monument);
  };

  const handleBack = () => {
    // Revenir à la liste des monuments
    setSelectedMonument(null);
  };

  const handleTimelineClick = () => {
    // Naviguer vers la page de la frise chronologique
    navigate("/calendar");
  };

  const handleProfileClick = () => {
    // Naviguer vers la page de profil
    navigate("/profile");
  };

  return (
      <div className="monument-grid-page">
        {/* Header avec gestion de la recherche et profil utilisateur */}
        <Header
            username={currentUser ? currentUser.name : ""}
            onSearch={handleSearch}
            onProfileClick={handleProfileClick}
        />

        {/* Logo redirigeant vers la page d'accueil */}
        <Link to="/home" className="logo-container">
          <img src={logo} alt="Logo du projet" className="project-logo" />
        </Link>

        {selectedMonument ? (
            // Afficher les détails d'un monument si un monument est sélectionné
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

              {/* Bouton pour afficher le calendrier */}
              <div className="timeline-button-container">
                <button className="timeline-button" onClick={handleTimelineClick}>
                  Afficher le Calendrier
                </button>
              </div>
            </div>
        )}
      </div>
  );
};

export default MonumentGrid;

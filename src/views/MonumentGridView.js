import React, { useState, useEffect } from "react";
import Monument from "../models/Monument"; // Import du modèle
import SearchBar from "../components/SearchBar";
import MonumentCard from "../components/MonumentCard";
import MonumentDetails from "./MonumentDetails";
import "../css/MonumentGrid.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const MonumentGrid = () => {
  const [filteredMonuments, setFilteredMonuments] = useState([]); // Monuments filtrés pour la recherche
  const [monumentList, setMonumentList] = useState([]); // Liste complète des monuments
  const [searchTerm, setSearchTerm] = useState(""); // Terme de recherche
  const [selectedMonument, setSelectedMonument] = useState(null); // Monument sélectionné pour afficher les détails
  const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
  const navigate = useNavigate(); // Hook pour gérer la navigation

  useEffect(() => {
    const fetchMonuments = async () => {
      try {
        const monuments = await Monument.fetchAll();
        setMonumentList(monuments);
        setFilteredMonuments(monuments);
      } catch (error) {
        console.error("Erreur lors du chargement des monuments :", error);
        alert("Une erreur est survenue lors du chargement des monuments.");
      }
    };

    fetchMonuments();

    const user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
      setCurrentUser(user);
    }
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


    useEffect(() => {
        
            setTimeout(() => {
                
                let card = document.querySelector('.zero');
                cacher(card);
                
                card = document.querySelector('.one');
                cacher(card);

                card = document.querySelector('.two');
                cacher(card);

                card = document.querySelector('.three');
                cacher(card);

                card = document.querySelector('.four');
                cacher(card);

                card = document.querySelector('.five');
                cacher(card);

                card = document.querySelector('.six');
                cacher(card);

                card = document.querySelector('.seven');
                cacher(card);

                const p = document.querySelector('.no-monuments-message');

                if (p) {
                  p.classList.remove("no-display");
                }

            }, 1000);
        
    }, []);


    function cacher(card) {
      if (card) {
        card.classList.add("no-display");
      }
    }


  return (
    <div className="monument-grid-page">
      {/* Header avec gestion de la recherche et profil utilisateur */}
      <Header
        username={currentUser ? currentUser.name : ""}
        onSearch={handleSearch} // Passer la fonction de recherche
        onProfileClick={handleProfileClick}
      />

      <div className="timeline-button-container">
        <button className="timeline-button" onClick={handleTimelineClick}>
          Afficher le Calendrier
        </button>
      </div>

      {selectedMonument ? (
        // Afficher les détails d'un monument si un monument est sélectionné
        <MonumentDetails monument={selectedMonument} onBack={handleBack} />
      ) : (
        <div className="scroll">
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
              <>
              <div className="flCard one"></div>
              <div className="flCard two"></div>
              <div className="flCard three"></div>
              <div className="flCard four"></div>
              <div className="flCard five"></div>
              <div className="flCard six"></div>
              <div className="flCard seven"></div>
              <div className="flCard zero"></div>
              <p className="no-monuments-message no-display">Aucun monument trouvé.</p></>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonumentGrid;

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
  const [currentPage, setCurrentPage] = useState(1); // Page actuelle
  const [monumentsPerPage] = useState(100); // Nombre de monuments à afficher par page
  const navigate = useNavigate(); // Hook pour gérer la navigation

  useEffect(() => {
    const fetchMonuments = async () => {
      try {
        //const monuments = await Monument.fetchReco("Saône-et-Loire", 2 ,new Date(), "00:00:00", false); //Permet de réaliser des tests concernant la sélection de monuments sans avoir à remplir le formulaire d'évènement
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
                

              for (let i = 0 ; i < 8 ; i++) {

                let card = document.querySelector('.flCard');
                cacher(card);
                
              }

                const p = document.querySelector('.no-monuments-message');

                if (p) {
                  p.classList.remove("no-display");
                }

            }, 1000);
        
    }, []);


    function cacher(card) {
      if (card) {
        card.classList.add("no-display");
        card.classList.remove("flCard");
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
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <div className="flCard"></div>
              <p className="no-monuments-message no-display">Aucun monument trouvé.</p></>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonumentGrid;

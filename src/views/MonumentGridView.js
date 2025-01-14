import React, { useState, useEffect } from "react";
import Monument from "../models/Monument"; // Import du modèle
import MonumentCard from "../components/MonumentCard";
import MonumentDetails from "./MonumentDetails";
import "../css/MonumentGrid.css";
import Header from "../components/Header";
import { Link, useNavigate } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";

const MonumentGrid = () => {
    const [filteredMonuments, setFilteredMonuments] = useState([]); // Monuments filtrés pour la recherche
    const [monumentList, setMonumentList] = useState([]); // Liste complète des monuments
    console.log(monumentList);
    const [searchTerm, setSearchTerm] = useState(""); // Terme de recherche
    const [selectedMonument, setSelectedMonument] = useState(null); // Monument sélectionné pour afficher les détails
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    const navigate = useNavigate(); // Hook pour gérer la navigation

    useEffect(() => {
        const fetchMonuments = async () => {
            try {
                const monuments = await Monument.fetchAll(); // Utilisation du modèle
                setMonumentList(monuments);
                setFilteredMonuments(monuments);
            } catch (error) {
                console.error("Erreur lors du chargement des monuments :", error);
                alert("Une erreur est survenue lors du chargement des monuments.");
            }
        };

        fetchMonuments();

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
            {/* Header avec gestion de la recherche et profil utilisateur 
            <Header
                username={currentUser ? currentUser.name : ""}
                onSearch={handleSearch}
                onProfileClick={handleProfileClick}
            />*/}

            {/* Logo redirigeant vers la page d'accueil */}
            <Link to="/home" className="logo-container" onClick={handleBack}>
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>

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
                            <p className="no-monuments-message">Aucun monument trouvé.</p>
                        )}
                    </div>

                    {/* Bouton pour afficher le calendrier */}
                    
                </div>
            )}
        </div>
    );
};

export default MonumentGrid;

import React, { useState, useContext } from "react";
import "../css/Header.css";
import { FaSearch, FaFilter, FaBell, FaShoppingBag, FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../components/AuthContext"; // Assurez-vous d'avoir le bon chemin pour AuthContext
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "./ParcheminPopup"; // Importer le composant de la popup

const Header = ({ onSearch }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate(); // Hook pour la navigation
    const [showLogoutPopup, setShowLogoutPopup] = useState(false); // Gère l'affichage de la popup

    const confirmLogout = () => {
        logout(); // Déconnexion
        setShowLogoutPopup(false); // Ferme la popup
    };

    return (
        <div className="header">
            {/* Barre de recherche */}
            <div className="header-search">
                <FaSearch className="icon search-icon" />
                <input
                    type="text"
                    placeholder="Rechercher un lieu"
                    className="search-input"
                    onChange={(e) => onSearch(e.target.value)}
                />
                <FaFilter className="icon filter-icon" />
            </div>

            {/* Icones du centre */}
            <div className="header-icons">
                <FaShoppingBag className="icon" />
                <div className="notification-wrapper">
                    <FaBell className="icon notification-icon" />
                    <span className="notification-badge">1</span>
                </div>
            </div>

            {/* Profil utilisateur */}
            
                {user ? (
                    
                    <div className="header-user">

                        <FaUserCircle
                            className="icon user-icon"
                            onClick={() => navigate("/profile")} // Redirige vers /profile
                        />
                        <span className="username">{user?.prenom || "Invité"}</span>
                        <FaCog className="icon settings-icon" />
                        {user && ( // Affiche l'icône de déconnexion uniquement si un utilisateur est connecté
                        <FaSignOutAlt
                            className="icon logout-icon"
                            onClick={() => setShowLogoutPopup(true)} // Affiche la popup de confirmation
                        />
                                )}
                    </div>
                    
                ) : (
                    
                    <div className="connexion-button header-user" onClick={() => navigate("/login")}>
                        <span >Se connecter</span>
                    </div>
                )}
            

            {/* Utilisation de ParcheminPopup */}
            <ParcheminPopup
                isOpen={showLogoutPopup}
                title="Confirmation de déconnexion"
                content={
                    <div>
                        <p>Voulez-vous vraiment vous déconnecter ?</p>
                        <div className="popup-buttons">
                            <button className="confirm-button" onClick={confirmLogout}>
                                Oui
                            </button>
                            <button className="cancel-button" onClick={() => setShowLogoutPopup(false)}>
                                Non
                            </button>
                        </div>
                    </div>
                }
                onClose={() => setShowLogoutPopup(false)}
            />

            <div className="filter-choose">

                    <p>Trier par :</p>

                    <button className="Date-filter">date</button>

                    <button className="Name-filter">nom</button>

            </div>

        </div>

    );
};

export default Header;

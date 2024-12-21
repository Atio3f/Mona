import React, { useState } from "react";
import "../css/Header.css";
import { FaSearch, FaFilter, FaBell, FaShoppingBag, FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header = ({ username, onSearch }) => {
    const [showLogoutPopup, setShowLogoutPopup] = useState(false); // État pour afficher la popup
    const navigate = useNavigate(); // Utilisé pour la navigation

    const handleProfileClick = () => {
        // Vérifie si un utilisateur est connecté
        const user = JSON.parse(sessionStorage.getItem("user"));

        if (user) {
            // Redirige vers le profil utilisateur si connecté
            navigate("/profile");
        } else {
            // Redirige vers le composant Login si non connecté
            navigate("/");
        }
    };

    const handleLogout = () => {
        // Déconnecte l'utilisateur
        sessionStorage.removeItem("user");
        navigate("/home"); // Redirige vers la page de connexion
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
            <div className="header-user">
                <FaUserCircle className="icon user-icon" onClick={handleProfileClick} />
                <span className="username">{username}</span>
                <FaCog className="icon settings-icon" />
                <FaSignOutAlt
                    className="icon logout-icon"
                    onClick={() => setShowLogoutPopup(true)} // Affiche la popup de déconnexion
                />
            </div>

            {/* Popup de confirmation de déconnexion */}
            {showLogoutPopup && (
                <div className="logout-popup">
                    <div className="popup-content">
                        <h3>Voulez-vous vraiment vous déconnecter ?</h3>
                        <div className="popup-buttons">
                            <button className="confirm-button" onClick={handleLogout}>
                                Oui
                            </button>
                            <button className="cancel-button" onClick={() => setShowLogoutPopup(false)}>
                                Non
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Header;

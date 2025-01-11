import React, { useState, useContext } from "react";
import "../css/Header.css";
import {
    FaSearch,
    FaFilter,
    FaBell,
    FaShoppingBag,
    FaUserCircle,
    FaCog,
    FaSignOutAlt,
} from "react-icons/fa";
import { AuthContext } from "./AuthContext"; // Assurez-vous d'avoir le bon chemin pour AuthContext
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "./ParcheminPopup"; // Importer le composant de la popup

const Header = ({ onSearch }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate(); // Hook pour la navigation
    const [showLogoutPopup, setShowLogoutPopup] = useState(false); // Gère l'affichage de la popup
    const [showDevelopmentPopup, setShowDevelopmentPopup] = useState(false); // Gère l'affichage de la popup "en cours de développement"

    const confirmLogout = () => {
        logout(); // Déconnexion
        setShowLogoutPopup(false); // Ferme la popup
    };

    const handleProfileClick = () => {
        console.log(user)
        if (user?.role === "MonumentManager") {
            navigate("/myMonuments"); // Redirige vers la route /myMonuments
        } else {
            setShowDevelopmentPopup(true); // Affiche la popup
        }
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
                    />
                    <span className="username">{user?.prenom || "Invité"}</span>
                    <FaCog className="icon settings-icon"
                           onClick={handleProfileClick} />
                    {user && (
                        <FaSignOutAlt
                            className="icon logout-icon"
                            onClick={() => setShowLogoutPopup(true)} // Affiche la popup de confirmation
                        />
                    )}
                </div>
            ) : (
                <div
                    className="connexion-button header-user"
                    onClick={() => navigate("/login")}
                >
                    <span>Se connecter</span>
                </div>
            )}

            {/* Popup de confirmation de déconnexion */}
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
                            <button
                                className="cancel-button"
                                onClick={() => setShowLogoutPopup(false)}
                            >
                                Non
                            </button>
                        </div>
                    </div>
                }
                onClose={() => setShowLogoutPopup(false)}
            />

            {/* Popup "en cours de développement" */}
            <ParcheminPopup
                isOpen={showDevelopmentPopup}
                title="Fonctionnalité en développement"
                content={
                    <p>La route /myEvenement est en cours de développement.</p>
                }
                onClose={() => setShowDevelopmentPopup(false)}
            />
        </div>
    );
};

export default Header;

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
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "./ParcheminPopup";

const Header = ({ onSearch }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showLogoutPopup, setShowLogoutPopup] = useState(false);
    const [showDevelopmentPopup, setShowDevelopmentPopup] = useState(false);

    const confirmLogout = () => {
        logout();
        setShowLogoutPopup(false);
    };

    const handleProfileClick = () => {
        navigate("/profile");
    };

    const handleSettingsClick = () => {
        if (user?.role === "MonumentManager") {
            navigate("/myMonuments");
        } else if (user?.role === "EventManager") {
            navigate("/myEvents");
        } else {
            // Optionnel : afficher une alerte ou rediriger vers une page par défaut
            console.warn("Role inconnu. Redirection par défaut.");
        }
    };

    return (
        <div className="header">
            <div className="header-search">
                <FaSearch className="icon search-icon" />
                <input
                    type="text"
                    placeholder="Rechercher un lieu"
                    className="search-input"
                    onChange={(e) => onSearch(e.target.value)}
                />

                <FaFilter className="icon filter-icon"/>
                

                <div className="filter-choose">

                    <p>Trier par :</p>

                    <button className="Date-filter">date</button>

                    <button className="Name-filter">nom</button>

                </div>

            </div>

            <div className="header-icons">
                <FaShoppingBag className="icon" />
                <div className="notification-wrapper">
                    <FaBell className="icon notification-icon" />
                    <span className="notification-badge">1</span>
                </div>
            </div>

            {user ? (
                <div className="header-user">
                    <FaUserCircle
                        className="icon user-icon"
                        onClick={handleProfileClick}
                    />
                    <span className="username">{user?.prenom || "Invité"}</span>
                    <FaCog className="icon settings-icon" onClick={handleSettingsClick} />
                    <FaSignOutAlt
                        className="icon logout-icon"
                        onClick={() => setShowLogoutPopup(true)}
                    />
                </div>
            ) : (
                <div
                    className="connexion-button header-user"
                    onClick={() => navigate("/login")}
                >
                    <span>Se connecter</span>
                </div>
            )}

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

            <ParcheminPopup
                isOpen={showDevelopmentPopup}
                title="Fonctionnalité en développement"
                content={<p>La route est en cours de développement.</p>}
                onClose={() => setShowDevelopmentPopup(false)}
            />
        </div>
    );
};

export default Header;

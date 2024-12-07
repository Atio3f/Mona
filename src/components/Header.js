import React from "react";
import "../css/Header.css";
import { FaSearch, FaFilter, FaBell, FaShoppingBag, FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";

const Header = ({ username, onSearch }) => {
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
                <FaUserCircle className="icon user-icon" />
                <span className="username">{username}</span>
                <FaCog className="icon settings-icon" />
                <FaSignOutAlt className="icon logout-icon" />
            </div>
        </div>
    );
};

export default Header;

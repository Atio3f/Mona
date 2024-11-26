import React from "react";
import SearchBar from "./SearchBar";
import "../css/Header.css";
import { FaSearch, FaBell, FaShoppingCart, FaUserCircle, FaCog } from "react-icons/fa";

const Header = ({ username, onSearch }) => {
  return (
    <div className="header">
      {/* Barre de recherche */}
      <div className="header-search">
        <FaSearch className="icon search-icon" />
        <SearchBar onSearch={onSearch} /> {/* Passez la prop onSearch */}
        <FaSearch className="icon filter-icon" />
      </div>

      {/* Icones du centre */}
      <div className="header-icons">
        <FaShoppingCart className="icon cart-icon" />
        <div className="notification-wrapper">
          <FaBell className="icon notification-icon" />
          <span className="notification-badge">2</span>
        </div>
      </div>

      {/* Profil utilisateur */}
      <div className="header-user">
        <FaUserCircle className="icon user-icon" />
        <span>{username}</span>
        <FaCog className="icon settings-icon" />
      </div>
    </div>
  );
};

export default Header;



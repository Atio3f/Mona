import React, { useState, useContext, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../css/Header.css";
import "../css/VariablesDeCouleurs.css";
import {
  FaSearch,
  FaFilter,
  FaBell,
  FaShoppingBag,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaTrash,
  FaCalendarAlt,
} from "react-icons/fa";
import { MdGridOn } from "react-icons/md";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import ParcheminPopup from "./ParcheminPopup";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";

const Header = ({ onSearch, currentPath }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showDevelopmentPopup, setShowDevelopmentPopup] = useState(false);

  const cacheRecherche =
    currentPath === "/profile" ||
    currentPath === "/myMonuments" ||
    currentPath === "/calendar" ||
    currentPath === "/cart";

  const [notifications, setNotifications] = useState([
    "Bienvenue sur Mona !",
    "Un nouvel événement est disponible.",
    "Un lieu que vous suivez a été mis à jour.",
  ]);

  const confirmLogout = () => {
    logout();
    setShowLogoutPopup(false);
  };

  const handleProfileClick = () => {
    navigate("/profile");
  };

  const handleCartClick = () => {
    navigate("/cart");
  };

  const handleCalendarClick = () => {
    navigate("/calendar");
  };

  const handleGridClick = () => {
    navigate("/event");
  };

  const handleSettingsClick = () => {
    console.log(user.role);
    if (user?.role == 2) {
      navigate("/myMonuments");
    } else if (user?.role == 3) {
      navigate("/myEvents");
    } else if (user?.role == 1) {
      navigate("/admin");
    } else {
      // Optionnel : afficher une alerte ou rediriger vers une page par défaut
      console.warn("Role inconnu. Redirection par défaut.");
    }
  };

  // Référence pour la boîte de notifications
  const notificationsRef = useRef();

  const toggleNotifications = () => {
    setShowNotifications((prev) => !prev);
  };

  const deleteNotification = (indexToDelete) => {
    setNotifications((prevNotifications) =>
      prevNotifications.filter((_, index) => index !== indexToDelete)
    );
  };

  // Fermer les notifications si on clique en dehors de la boîte
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fonction pour ajouter une notification personnalisée
  const addNotification = (message) => {
    setNotifications((prevNotifications) => [...prevNotifications, message]);
  };

  return (
    <div className="header">
      <Link to="/event" className="logo-container">
        <img src={logo} alt="Logo du projet" className="project-logo" />
      </Link>

      {!cacheRecherche && (
        <>
          <div className="header-search">
            <FaSearch className="icon search-icon" />
            <input
              type="text"
              placeholder="Rechercher un lieu"
              className="search-input"
              onChange={(e) =>
                typeof onSearch === "function" ? onSearch(e.target.value) : ""
              }
            />

            <FaFilter className="icon filter-icon" />

            <div className="filter-choose">
              <p>Trier par :</p>

              <button className="Date-filter">date</button>

              <button className="Name-filter">nom</button>
            </div>
          </div>

          <div className="header-icons">
            <FaCalendarAlt
              className="icon"
              onClick={handleCalendarClick}
              title="Afficher le calendrier"
            />
            {user? (
            <FaShoppingBag
              className="icon"
              onClick={handleCartClick}
              title="Afficher le panier"
            />): ""}
            <div className="notification-wrapper">
              <FaBell
                className="icon notification-icon"
                onClick={toggleNotifications}
                title="Afficher les notifications"
              />
              <span className="notification-badge">{notifications.length}</span>
            </div>
          </div>

          {showNotifications && (
            <div className="notifications-box" ref={notificationsRef}>
              <h4>Notifications</h4>
              <ul>
                {notifications.map((notif, index) => (
                  <li key={index} className="notification-item">
                    <span>{notif}</span>
                    <FaTrash
                      className="icon trash-icon"
                      onClick={() => deleteNotification(index)}
                      title="Supprimer"
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {user ? (
            <div className="header-user">
              <FaUserCircle
                className="icon user-icon"
                onClick={handleProfileClick}
                title="Afficher la page utilisateur"
              />
              <span className="username">{user?.prenom || "Invité"}</span>
              <FaCog
                className="icon settings-icon"
                onClick={handleSettingsClick}
                title="Afficher la page de gestion des monuments"
              />
              <FaSignOutAlt
                className="icon logout-icon"
                onClick={() => setShowLogoutPopup(true)}
                title="Se déconnecter"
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
        </>
      )}

      {cacheRecherche && (
        <>
          <div className="header-icons-no-search">
            <div className="icon2" onClick={handleGridClick}>
              {" "}
              <MdGridOn /> Evenements
            </div>

            <div className="icon2" onClick={handleCartClick}>
              <FaShoppingBag /> Panier
            </div>

            <div className="notification-wrapper-no-search">
              <div className="icon2" onClick={toggleNotifications}>
                <FaBell className="notification-icon" /> Notifications
                <span className="notification-badge-no-search">
                  {notifications.length}
                </span>
              </div>
            </div>
          </div>

          {showNotifications && (
            <div className="notifications-box-no-search" ref={notificationsRef}>
              <h4>Notifications</h4>
              <ul>
                {notifications.map((notif, index) => (
                  <li key={index} className="notification-item">
                    <span>{notif}</span>
                    <FaTrash
                      className="icon trash-icon"
                      onClick={() => deleteNotification(index)}
                      title="Supprimer"
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {user ? (
            <div className="header-user-no-search">
              <div className="user-box">
                <FaUserCircle
                  className="icon user-icon"
                  onClick={handleProfileClick}
                />{" "}
                &nbsp;
                <span className="username">{user?.prenom || "Invité"}</span>
              </div>
              <div className="user-box" onClick={handleSettingsClick}>
                <FaCog className="settings-icon icon" />
                <span className="username">Gestion</span>
              </div>

              <button
                className="logout-icon logout-div"
                onClick={() => setShowLogoutPopup(true)}
              >
                <FaSignOutAlt onClick={() => setShowLogoutPopup(true)} />{" "}
                Déconnexion
              </button>
            </div>
          ) : (
            <div
              className="connexion-button header-user"
              onClick={() => navigate("/login")}
            >
              <span>Se connecter</span>
            </div>
          )}
        </>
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

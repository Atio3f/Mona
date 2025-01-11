import React, { useContext, useEffect, useState } from "react";
import "../css/UserProfile.css";
import {
    FaUserCircle,
    FaEnvelope,
    FaKey,
    FaEdit,
    FaUserTag,
    FaMonument,
    FaLock,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import logo from "../data/logo.png";
import ParcheminPopup from "../components/ParcheminPopup"; // Importez la popup
import { MdEvent } from "react-icons/md";
import texte from "../data/TexteMonaClair.png";

const UserProfile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    useEffect(() => {
        console.log(user);
        if (!user) {
            navigate("/");
        }
    }, [user, navigate]);

    if (!user) return null;

    const renderRole = (role) => {
        const roleStyles = {
            Admin: "role-admin",
            Manager: "role-manager",
            MonumentManager: "role-monument-manager",
            EventManager: "role-event-manager",
            User: "role-user",
            Guest: "role-guest",
        };

        const roleLabels = {
            Admin: "Administrateur",
            Manager: "Manager",
            MonumentManager: "Gestionnaire de Monuments",
            EventManager: "Prestataire d'Événements",
            User: "Utilisateur",
            Guest: "Invité",
        };

        return (
            <div className={`user-role ${roleStyles[role] || "role-default"}`}>
                <FaUserTag className="role-icon" />
                {roleLabels[role] || "Rôle Inconnu"}
            </div>
        );
    };

    const handleLogout = () => {
        // Ouvrir la popup de confirmation
        setIsPopupOpen(true);
    };

    const confirmLogout = () => {
        // Confirmer la déconnexion
        setIsPopupOpen(false);
        logout();
    };

    return (
        <div className="user-profile-container">
            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>

            <div className="profile-info">
                <div className="profile-header">
                    <div className="user-avatar">
                        <FaUserCircle className="profile-icon" />
                    </div>
                    <div className="user-details">
                        <h2>{`${user.nom} ${user.prenom}`}</h2>
                        {renderRole(user.role)}
                        <button className="edit-profile-button">
                            Modifier votre profil &nbsp;
                            <FaEdit className="edit-icon" />
                        </button>
                    </div>
                </div>

                <div className="profile-details">
                    <h3>Informations personnelles</h3>
                    <div className="profile-detail">
                        <FaEnvelope className="detail-icon" />
                        <span className="label">E-mail : {user.email}</span>
                        
                        <FaEdit className="edit-icon-inline" />
                    </div>
                    <div className="profile-detail">
                        <FaKey className="detail-icon" />
                        <span className="label">Mot de passe : ********</span>
                        
                        <FaEdit className="edit-icon-inline" />
                    </div>
                </div>

                <div className="additional-actions">
                    <h3>Actions supplémentaires</h3>
                    
                    {user.role === "EventManager" && (
                        <Link to="/createEvent" className="event-manager-link">
                            <MdEvent className="link-icon" />
                            &nbsp; Publier un évènement
                        </Link>
                    )}
                    {user.role === "EventManager" && (
                        <Link to="/myEvents" className="event-manager-link">
                            <MdEvent className="link-icon" />
                            &nbsp; Gérer mes évènements
                        </Link>
                    )}
                    <Link to="/security" className="security-settings-link">
                        <FaLock className="link-icon" />
                        &nbsp; Paramètres de sécurité
                    </Link>
                </div>
            </div>

            <div className="privacy-policy-link">
                <p>
                    Consultez notre <Link to="/politique">Politique de Confidentialité</Link>.
                </p>
            </div>

            <div className="logout-container">
                <button className="logout-button" onClick={handleLogout}>
                    Se déconnecter
                </button>
            </div>

            {/* Popup de confirmation */}
            <ParcheminPopup
                isOpen={isPopupOpen}
                title="Confirmer la déconnexion"
                content={
                    <div>
                        <p>Êtes-vous sûr de vouloir vous déconnecter ?</p>
                        <div className="popup-buttons">
                            <button
                                className="confirm-button"
                                onClick={confirmLogout}
                            >
                                Oui
                            </button>
                            <button
                                className="cancel-button"
                                onClick={() => setIsPopupOpen(false)}
                            >
                                Non
                            </button>
                        </div>
                    </div>
                }
                onClose={() => setIsPopupOpen(false)}
            />
        </div>
    );
};

export default UserProfile;

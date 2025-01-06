import React, { useContext, useEffect } from "react";
import "../css/UserProfile.css";
import {
    FaUserCircle,
    FaMapMarkerAlt,
    FaEnvelope,
    FaKey,
    FaEdit,
    FaUserTag,
    FaMonument,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import logo from "../data/logo.png";

const UserProfile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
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
            EventManager: "Gestionnaire d'Événements",
            User: "Utilisateur",
            Guest: "Invité",
        };

        return (
            <div className={`user-role ${roleStyles[role] || "role-default"}`}>
                <FaUserTag className="role-icon" />
                <span>{roleLabels[role] || "Rôle Inconnu"}</span>
            </div>
        );
    };

    return (
        <div className="user-profile-container">
            {/* Logo */}
            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
            </Link>

            {/* Informations du profil utilisateur */}
            <div className="profile-info">
                <div className="profile-header">
                    <div className="user-avatar">
                        <FaUserCircle className="profile-icon" />
                    </div>
                    <h2>
                        {user.nom} {user.prenom}
                    </h2>
                    {renderRole(user.role)}
                    <button className="edit-profile-button">
                        Modifier votre profil
                        <FaEdit className="edit-icon" />
                    </button>
                </div>
                <div className="profile-details">
                    <div className="profile-detail">
                        <FaEnvelope className="detail-icon" />
                        <span className="label">E-mail :</span>
                        {user.email}
                        <FaEdit className="edit-icon-inline" />
                    </div>
                    <div className="profile-detail">
                        <FaKey className="detail-icon" />
                        <span className="label">Mot de passe :</span>
                        ********
                        <FaEdit className="edit-icon-inline" />
                    </div>
                </div>
            </div>

            {/* Lien pour les Gestionnaires de Monuments */}
            {user.role === "MonumentManager" && (
                <div className="profile-link">
                    <Link to="/myMonuments" className="monument-manager-link">
                        <FaMonument className="link-icon" />
                        Gérer mes monuments
                    </Link>
                </div>
            )}

            {/* Lien vers la politique de confidentialité */}
            <div className="privacy-policy-link">
                <p>
                    Consultez notre <Link to="/politique">Politique de Confidentialité</Link>.
                </p>
            </div>

            {/* Bouton de déconnexion */}
            <div className="logout-container">
                <button className="logout-button" onClick={logout}>
                    Se déconnecter
                </button>
            </div>
        </div>
    );
};

export default UserProfile;

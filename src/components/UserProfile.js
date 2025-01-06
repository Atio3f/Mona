import React, { useContext, useEffect } from "react";
import "../css/UserProfile.css";
import { FaUserCircle, FaMapMarkerAlt, FaBirthdayCake, FaEnvelope, FaKey, FaEdit } from "react-icons/fa";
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
                    <h2>{user.name}</h2>
                    <button className="edit-profile-button">
                        Modifier votre profil
                        <FaEdit className="edit-icon" />
                    </button>
                </div>
                <div className="profile-details">
                    <div className="profile-detail">
                        <FaMapMarkerAlt className="detail-icon" />
                        <span className="label">Adresse :</span>
                        {user.address}
                        <FaEdit className="edit-icon-inline" />
                    </div>
                    <div className="profile-detail">
                        <FaBirthdayCake className="detail-icon" />
                        <span className="label">Date de naissance :</span>
                        {user.birthDate}
                        <FaEdit className="edit-icon-inline" />
                    </div>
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

            {/* Statut */}
            <div className="profile-status">
                <h3 className="status-title">Statut</h3>
                <p>Vous n'avez actuellement aucun rôle.</p>
                <div className="status-buttons">
                    <button className="status-button">Devenir prestataire</button>
                    <button className="status-button">Ajouter votre site</button>
                </div>
            </div>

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

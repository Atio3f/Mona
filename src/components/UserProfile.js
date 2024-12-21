import React, { useEffect, useState } from "react";
import "../css/UserProfile.css";
import { FaUserCircle, FaMapMarkerAlt, FaBirthdayCake, FaEnvelope, FaKey, FaEdit } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "../data/logo.png";

const UserProfile = () => {
    const [user, setUser] = useState(null); // État pour stocker les données de l'utilisateur
    const navigate = useNavigate(); // Hook pour la navigation

    useEffect(() => {
        // Vérifie si un utilisateur est connecté
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            // Redirige vers la page de connexion si aucun utilisateur n'est connecté
            navigate("/");
        }
    }, [navigate]);

    const handleLogout = () => {
        // Déconnecte l'utilisateur et redirige vers la page de connexion
        sessionStorage.removeItem("user");
        navigate("/home");
    };

    if (!user) {
        return null; // Ne rien afficher tant que la redirection est en cours
    }

    return (
        <div className="user-profile-container">
            {/* Logo */}
            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
            </Link>

            {/* Partie profil utilisateur */}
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

            {/* Partie statut */}
            <div className="profile-status">
                <h3 className="status-title">Statut</h3>
                <p>Vous n'avez actuellement aucun rôle.</p>
                <p>Rejoindre le rôle prestataire vous permet d'ajouter et gérer vos propres événements.</p>
                <div className="status-buttons">
                    <button className="status-button">Devenir prestataire</button>
                    <button className="status-button">Ajouter votre site</button>
                </div>
            </div>

            {/* Bouton de déconnexion */}
            <div className="logout-container">
                <button className="logout-button" onClick={handleLogout}>
                    Se déconnecter
                </button>
            </div>
        </div>
    );
};

export default UserProfile;

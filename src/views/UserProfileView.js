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
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        prenom: "",
        nom: "",
        email: "",
    });
    const [passwordPopupOpen, setPasswordPopupOpen] = useState(false);



    useEffect(() => {
        console.log(user);
        if (!user) {
            navigate("/");
        } else {
            setEditData({
                prenom: user.prenom,
                nom: user.nom,
                email: user.email,
            });
        }
    }, [user, navigate]);

    if (!user) return null;

    const renderRole = (role) => {
        const roleStyles = {
            1: "role-admin",
            Manager: "role-manager",
            2: "role-monument-manager",
            3: "role-event-manager",
            4: "role-user",
            Guest: "role-guest",
        };

        const roleLabels = {
            1: "Administrateur",
            Manager: "Manager",
            2: "Gestionnaire de Monuments",
            3: "Prestataire d'Événements",
            4: "Utilisateur",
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

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSaveChanges = async () => {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backPSQL/api.php/utilisateurs", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(editData),
            });

            if (response.ok) {
                alert("Modifications enregistrées avec succès !");
                setIsEditing(false);
            } else {
                alert("Une erreur est survenue lors de la sauvegarde des modifications.");
            }
        } catch (error) {
            console.error("Erreur :", error);
            alert("Erreur de connexion au serveur.");
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditData({
            prenom: user.prenom,
            nom: user.nom,
            email: user.email,
        });
    };

    const handlePasswordChange = () => {
        setPasswordPopupOpen(true);
    };

    return (
        <div className="user-profile-container">

            <div className="profile-info">
                <div className="profile-header">
                    <div className="user-avatar">
                        <FaUserCircle className="profile-icon" />
                    </div>
                    <div className="user-details">
                        <h2>{`${editData.nom} ${editData.prenom}`}</h2>
                        {renderRole(user.role)}
                        {!isEditing && (
                        <button className="edit-profile-button" onClick={handleEditToggle}>
                            Modifier votre profil &nbsp;
                            <FaEdit className="edit-icon" />
                        </button>
                        )}
                    </div>
                </div>

                <div className="profile-details">
                    <h3>Informations personnelles</h3>

                    <div className="profile-detail">
                        <FaUserCircle className="detail-icon" />
                        {isEditing ? (
                            <input
                                type="text"
                                name="prenom"
                                value={editData.prenom}
                                onChange={handleInputChange}
                                className="edit-input"
                                placeholder="Prénom"
                            />
                        ) : (
                            <span className="label">Prénom : {user.prenom}</span>
                        )}
                    </div>

                    <div className="profile-detail">
                        <FaUserCircle className="detail-icon" />
                        {isEditing ? (
                            <input
                                type="text"
                                name="nom"
                                value={editData.nom}
                                onChange={handleInputChange}
                                className="edit-input"
                                placeholder="Nom"
                            />
                        ) : (
                            <span className="label">Nom : {user.nom}</span>
                        )}
                    </div>


                    <div className="profile-detail">
                        <FaEnvelope className="detail-icon" />
                        {isEditing ? (
                            <input
                                type="email"
                                name="email"
                                value={editData.email}
                                onChange={handleInputChange}
                                className="edit-input"
                                placeholder="Email"
                            />
                        ) : (
                            <span className="label">E-mail : {user.email}</span>
                        )}
                    </div>

                    <div className="profile-detail">
                        <FaKey className="detail-icon" />
                        <span className="label">Mot de passe :</span>
                        {isEditing ? (
                        <button
                            className="change-password-button"
                            onClick={handlePasswordChange}
                        >
                            Modifier le mot de passe
                        </button>
                        ) : (
                            <span className="password-placeholder">********</span>
                        )}
                    </div>

                </div>

                {isEditing && (
                    <div className="edit-actions">
                        <button className="save-button" onClick={handleSaveChanges}>
                            Enregistrer
                        </button>
                        <button className="cancel-button" onClick={handleEditToggle}>
                            Annuler
                        </button>
                    </div>
                )}


                <div className="additional-actions">
                    <h3>Actions supplémentaires</h3>
                    
                    {user.role === 3 && (
                        <Link to="/createEvent" className="event-manager-link">
                            <MdEvent className="link-icon" />
                            &nbsp; Publier un évènement
                        </Link>
                    )}
                    {user.role === 3 && (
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

            {/* Popup pour changement de mot de passe */}
            <ParcheminPopup
                isOpen={passwordPopupOpen}
                title="Modifier le mot de passe"
                content={
                    <div>
                        <div className="password-field">
                            <label>Ancien mot de passe :</label>
                            <input type="password" className="password-input" />
                        </div>
                        <div className="password-field">
                            <label>Nouveau mot de passe :</label>
                            <input type="password" className="password-input" />
                        </div>
                        <div className="popup-buttons">
                            <button className="confirm-button">OK</button>
                            <button
                                className="cancel-button"
                                onClick={() => setPasswordPopupOpen(false)}
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                }
                onClose={() => setPasswordPopupOpen(false)}
            />

        </div>
    );
};

export default UserProfile;

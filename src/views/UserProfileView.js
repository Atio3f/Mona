import React, { useContext, useEffect, useState } from "react";
import "../css/UserProfile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaKey,
  FaEdit,
  FaUserTag,
  FaLock,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import logo from "../data/logo.png";
import ParcheminPopup from "../components/ParcheminPopup"; // Importez la popup
import { MdEvent } from "react-icons/md";
import texte from "../data/TexteMonaClair.png";
import CreateMonumentDetailsForm from "../components/pop-up/CreateMonumentDetailsForm"; // Assurez-vous que ce composant existe
import CONFIG from "../config/config";
import { use } from "react";
import Panier from "../models/Panier";
import EvenementDetail from "../models/EvenementDetail";
import Monument from "../models/Monument";
import CartItems from "../components/CartItems";




const UserProfile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [passwordPopupOpen, setPasswordPopupOpen] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [cartItems, setCartItems] = useState([]); // State for cart items.
  const [error, setError] = useState(null);
  

  const [userHasMonument, setUserHasMonument] = useState(false);
  const [monumentDetails, setMonumentDetails] = useState([]);
  const [showMonumentForm, setShowMonumentForm] = useState(false); // État pour gérer le formulaire
  const [cartItemQuantity, setCartItemQuantity] = useState();


  const handleUpdatePanier = async (filtered_item) => {
        setCartItemQuantity(filtered_item);
  };


   // Fetch cart items.
   useEffect(() => {
    if (!user) return;

    

    const fetchCartItems = async () => {
      try {
        const apiCartItems = await Panier.fetchByUserIdPaye(user.id);
        if (apiCartItems && apiCartItems.length > 0) {
          const updatedCartItems = await Promise.all(
            apiCartItems.map(async (item) => {
              const eventDetail = await EvenementDetail.fetchByEvenementId(item.id_evenement);
              const monumentDetail = await Monument.fetchHistByMonumentId(item.id_monument);
              return {
                id: item.id,
                name: monumentDetail.name,
                eventTitle: eventDetail.titre !== undefined ? eventDetail.titre : false,
                date: eventDetail.date_debut,
                image: monumentDetail.photoUrl,
                price: eventDetail.prix,
                id_evenement: eventDetail.id_evenement,
              };
            })
          );
          setCartItems(updatedCartItems);
        } else {
          setCartItems([]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données du panier :", error);
        setError("Une erreur est survenue lors de la récupération des détails.");
      } 
    };

    fetchCartItems();
  }, [user]);

  

  useEffect(() => {
    console.log(user);
    if (!user) {
      navigate("/login");
    } else {
      setEditData(user);
      checkUserMonument(user.id);
    }
  }, [user, navigate]);

 if (!user) return null;

  const checkUserMonument = async (userId) => {
    try {
      const response = await fetch(
        `${CONFIG.BASE_URL}/monuments_details`
      );
      if (response.ok) {
        const monuments = await response.json();
        const userMonument = monuments.some(
          (monument) => monument.utilisateur_id == userId
        );
        setUserHasMonument(userMonument);
      } else {
        console.error("Erreur lors de la récupération des monuments.");
      }
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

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
      2: "Propriétaire de Monuments",
      3: "Prestataire d'Événements",
      4: "Visiteur",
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
      const response = await fetch(
        "http://82.165.56.139/MonaApi/data/back/pub/index.php/utilisateur",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editData),
        }
      );

      console.log(response);
      const data = await response.json();

      if (!response.ok) {
        if (data)
        alert(data.error || `Une erreur est survenue lors de la sauvegarde des modifications`);
      } else {
        alert("Modifications enregistrées avec succès !");
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Erreur :", error);
      alert("Erreur de connexion au serveur.");
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    console.log(user);
    setEditData({...user});
  };

  const handlePasswordChange = () => {
    setPasswordPopupOpen(true);
  };

  const handlePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirmPasswordChange = async () => {
    try {
      const response = await fetch(
        `${CONFIG.BASE_URL}/utilisateurs/password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(passwordData),
        }
      );

      if (response.ok) {
        alert("Mot de passe modifié avec succès !");
        setPasswordPopupOpen(false);
        setPasswordData({ oldPassword: "", newPassword: "" });
      } else {
        alert("Une erreur est survenue lors du changement de mot de passe.");
      }
    } catch (error) {
      console.error("Erreur :", error);
      alert("Erreur de connexion au serveur.");
    }
  };

  const handleDevenirPrestataire = () => {
    navigate("/devenirPrestataire")
  }

  const handleAddMonument = () => {
    setShowMonumentForm(true);
  };

  const handleCloseMonumentForm = () => {
    setShowMonumentForm(false);
  };



 

  const handleRemoveItem = async (itemId) => {
    try {
        console.log("Début du processus de suppression pour l'élément ID :", itemId);
        
        // Appel à la méthode deleteByCartId pour supprimer l'élément côté serveur
        console.log(cartItems);
        await Panier.deleteByCartId(itemId);
        setCartItems(cartItems.filter((item) => {
          return item.id !== itemId;
        }));
        console.log("Suppression côté serveur réussie.");

    } catch (error) {
        console.error("Erreur lors de la suppression de l'élément :", error);
        // Vous pouvez afficher un message d'erreur à l'utilisateur ici.
    }
  };

  return (
    <div className="user-profile-container">
      <div className="profile-info">
        <div className="profile-header">
          <div className="user-avatar">
            <FaUserCircle className="profile-icon" />
          </div>
          <div className="user-details">
            <div className="user-name-role">
              <h2>{`${editData.prenom} ${editData.nom}`}</h2>
              {renderRole(user.role)}
            </div>
            {!isEditing && (
              <button
                className="edit-profile-button"
                onClick={handleEditToggle}
              >
                Modifier mon profil &nbsp;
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
      </div>





          <CartItems items={cartItems} onRemove={handleRemoveItem} isUserProfileView={true} onUpdatePanier={handleUpdatePanier}/>

{/* Bouton d'ajout de monument */}
{user.role === 4 && !userHasMonument && (
        <div className="add-monument-container">
          <h3>Changer de rôle</h3>
          <div style={{display: "flex", gap: "10px"}}>
          <button className="logout-button" onClick={handleAddMonument}>
            Devenir propriétaire de monument
          </button>
          <button className="logout-button" onClick={handleDevenirPrestataire}>
            Devenir prestataire d'évènement
          </button>
          </div>
        </div>
      )}

      {/* Bouton d'ajout de monument */}
      {user.role === 2 && !userHasMonument && (
        <div className="add-monument-container">
          <h3>Aucun monument possédé trouvé. Commencez :</h3>
          <button className="logout-button" onClick={handleAddMonument}>
            Ajouter un monument
          </button>
        </div>
      )}

      {/* Affichage du formulaire d'ajout de monument */}
      {showMonumentForm && (
        <div className="monument-form-container">
          <CreateMonumentDetailsForm
            onClose={handleCloseMonumentForm} // Fonction pour fermer le formulaire
          />
        </div>
      )}

      <div className="privacy-policy-link">
        <p>
          Consultez notre{" "}
          <Link to="/politique">Politique de Confidentialité</Link>.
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
              <button className="confirm-button" onClick={confirmLogout}>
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
              <input type="password" className="password-input" name="oldPassword" onChange={handlePasswordInputChange}/>
            </div>
            <div className="password-field">
              <label>Nouveau mot de passe :</label>
              <input type="password" className="password-input" name="newPassword" onChange={handlePasswordInputChange}/>
            </div>
            <div className="popup-buttons">
              <button className="confirm-button" onClick={handleConfirmPasswordChange}>OK</button>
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

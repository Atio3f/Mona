import React, { useState, useEffect } from "react";
import Monument from "../models/Monument"; // Import du modèle
import MonumentCard from "../components/MonumentCard"; // Assurez-vous que la carte du monument a aussi été mise à jour
import "../css/Cart.css"; // Assurez-vous que ton fichier CSS est correct
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [monumentList, setMonumentList] = useState([]); // Liste des monuments dans le panier
  const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
  const navigate = useNavigate(); // Hook pour gérer la navigation

  useEffect(() => {
    // Récupérer les monuments pour le panier
    const fetchMonuments = async () => {
      try {
        const monuments = await Monument.fetchAll();
        setMonumentList(monuments);
      } catch (error) {
        console.error("Erreur lors du chargement des monuments dans le panier :", error);
        alert("Une erreur est survenue lors du chargement des monuments.");
      }
    };

    fetchMonuments();

    // Charger l'utilisateur connecté depuis sessionStorage
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleProfileClick = () => {
    // Naviguer vers la page de profil
    navigate("/profile");
  };

  const handleMonumentClick = (monument) => {
    // Gérer le clic sur un monument pour afficher ses détails
    navigate(`/monument/${monument.id}`);
  };

  return (
    <div className="cart-page">
      {/* Header avec gestion du profil utilisateur */}
      <Header
        username={currentUser ? currentUser.name : ""}
        onProfileClick={handleProfileClick}
      />

      <div className="cart-container">
        <h2>Monuments dans votre Panier</h2>

        <div className="cart-content">
          {monumentList.length > 0 ? (
            monumentList.map((monument) => (
              <MonumentCard
                key={monument.id}
                monument={monument}
                onClick={() => handleMonumentClick(monument)}
                className="cart-item" // Assurez-vous d'ajouter la nouvelle classe ici
              />
            ))
          ) : (
            <p>Aucun monument dans le panier.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;

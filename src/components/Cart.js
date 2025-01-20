import React, { useState, useEffect } from "react";
import Monument from "../models/Monument";
import MonumentCard from "../components/MonumentCard";
import CartItems from "../components/CartItems"; // Import the new CartItems component.
import "../css/Cart.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [monumentList, setMonumentList] = useState([]);
  const [cartItems, setCartItems] = useState([]); // State for cart items.
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch all monuments for suggestions.
    const fetchMonuments = async () => {
      try {
        const monuments = await Monument.fetchAll();
        setMonumentList(monuments);
      } catch (error) {
        console.error("Erreur lors du chargement des monuments :", error);
        alert("Une erreur est survenue.");
      }
    };

    fetchMonuments();

    // Load current user from session storage.
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (user) {
      setCurrentUser(user);
    }

    // Fetch cart items from API and localStorage.
    const fetchCartItems = async () => {
      try {
        const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/api.php/panier");
        if (!response.ok) {
          throw new Error(`Erreur HTTP ! statut : ${response.status}`);
        }
        const apiCartItems = await response.json();

        // Fetch cart items from localStorage.
        const localCartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

        // Merge API cart items with localStorage items.
        const mergedCartItems = [...apiCartItems, ...localCartItems];
        setCartItems(mergedCartItems);

        // Update localStorage with merged items.
        localStorage.setItem("cartItems", JSON.stringify(mergedCartItems));
      } catch (error) {
        console.error("Erreur lors de la récupération des données du panier :", error);
        alert("Une erreur est survenue lors du chargement du panier.");
      }
    };

    fetchCartItems();
  }, []);

  const handleMonumentClick = (monument) => {
    navigate(`/monument/${monument.id}`);
  };

  const handleRemoveItem = (itemId) => {
    const updatedItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedItems);
    localStorage.setItem("cartItems", JSON.stringify(updatedItems)); // Update local storage.
  };

  const handleCheckout = async () => {
    alert("Commande validée !");
    setCartItems([]);
    try {
      const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/api.php/reservation/insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date:"a",
          id_evenement: this.id_evenement,
          id_utilisateur: this.id_utilisateur,
        }),
      });
      
      const apiReservation = await response.json();


    if (response.ok) {
      alert("Données insérées avec succès !");
    } else {
      alert("Erreur : " + apiReservation.message);
    }
    } catch (error) {
      console.error("Error during insertion:", error);
    }



    try {
      const response = await fetch('http://82.165.56.139/MonaApi/data/tmp/api.php/cart/delete/${id}', {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date:"a",
          id_evenement: this.id_evenement,
          id_utilisateur: this.id_utilisateur,
        }),
      });

      const delCart = await response.json();

    if (response.ok) {
      alert("Données supprimées avec succès !");
    } else {
      alert("Erreur : ");
    }
    } catch (error) {
      console.error("Error during deletion:", error);
    }

    localStorage.removeItem("cartItems");
  };

  return (
    <div className="cart-page">
      <div className="cart-main-content">
        <div className="cart-title-section">
          <h1 className="cart-title">Panier</h1>
          <h2 className="cart-subtitle">
            {cartItems.length === 0
              ? "Votre panier est vide."
              : "Voici vos événements sélectionnés :"}
          </h2>
        </div>
        {/* Render CartItems */}
        <CartItems items={cartItems} onRemove={handleRemoveItem} />
      </div>
      <div className="checkout-section">
        <button className="checkout-button" onClick={handleCheckout}>
          Passer la commande
        </button>
      </div>

      <div className="cart-suggestions-section">
        <h3>Suggestions</h3>
        <div className="cart-suggestions">
          {monumentList.length > 0 ? (
            monumentList.map((monument) => (
              <MonumentCard
                key={monument.id}
                monument={monument}
                onClick={() => handleMonumentClick(monument)}
                className="cart-suggest-event"
              />
            ))
          ) : (
            <p>Aucune suggestion disponible.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;

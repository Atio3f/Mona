import React, { useState, useEffect } from "react";
import MonumentCard from "../components/MonumentCard";
import CartItems from "../components/CartItems"; // Import the new CartItems component.
import "../css/Cart.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [monumentList, setMonumentList] = useState([
    {
      id: 1,
      name: "Château de Versailles",
      location: "Versailles, France",
      image: "../../public/images/placeholder-image.webp",
    },
    {
      id: 2,
      name: "Colisée de Rome",
      location: "Rome, Italie",
      image: "../../public/images/placeholder-image.webp",
    },
    {
      id: 3,
      name: "Colisée de Rome",
      location: "Rome, Italie",
      image: "../../public/images/placeholder-image.webp",
    },
    {
      id: 4,
      name: "Colisée de Rome",
      location: "Rome, Italie",
      image: "../../public/images/placeholder-image.webp",
    },
    {
      id: 5,
      name: "Colisée de Rome",
      location: "Rome, Italie",
      image: "../../public/images/placeholder-image.webp",
    },
  ]);

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Visite nocturne du Château de Versailles",
      type: "Événement",
      date: "2025-01-25",
      image: "../../public/images/placeholder-image.webp",
      price: 25.5,
    },
    {
      id: 2,
      name: "Concert au Colisée de Rome",
      type: "Concert",
      date: "2025-02-10",
      image: "../../public/images/placeholder-image.webp",
      price: 50.0,
    },
    {
      id: 3,
      name: "Concert au Colisée de Rome",
      type: "Concert",
      date: "2025-02-10",
      image: "../../public/images/placeholder-image.webp",
      price: 50.0,
    },
    {
      id: 4,
      name: "Concert au Colisée de Rome",
      type: "Concert",
      date: "2025-02-10",
      image: "../../public/images/placeholder-image.webp",
      price: 50.0,
    },
    {
      id: 5,
      name: "Concert au Colisée de Rome",
      type: "Concert",
      date: "2025-02-10",
      image: "../../public/images/placeholder-image.webp",
      price: 50.0,
    },
  ]);

  const [currentUser, setCurrentUser] = useState({ id: 123, name: "John Doe" });
  const navigate = useNavigate();

  const handleMonumentClick = (monument) => {
    navigate(`/monument/${monument.id}`);
  };

  const handleRemoveItem = (itemId) => {
    const updatedItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedItems);
  };

  const handleCheckout = () => {
    alert("Commande validée ! Panier vidé.");
    setCartItems([]);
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

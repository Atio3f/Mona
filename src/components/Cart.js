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
  localStorage.setItem(
    "cartItems",
    JSON.stringify([
      { id: 1, name: "Fort de la Bastille", date: "2025-01-17", type: "Visite Simple", image: "/images/placeholder-image.webp", price: 19.89 },
      { id: 2, name: "Nom du lieu", date: "2025-01-17", type: "Chasse au trésor", image: "/images/placeholder-image.webp", price: 39.89 },
    ])
  );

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

    // Fetch cart items from local storage.
    const storedCartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(storedCartItems);
  }, []);

  const handleMonumentClick = (monument) => {
    navigate(`/monument/${monument.id}`);
  };

  const handleRemoveItem = (itemId) => {
    const updatedItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedItems);
    localStorage.setItem("cartItems", JSON.stringify(updatedItems)); // Update local storage.
  };

  const handleCheckout = () => {
    setCartItems();
  };

  return (
    <div className="cart-page">
      <div className="cart-main-content">
        <div className="cart-title-section">
          <h1 className="cart-title">Panier</h1>
          <h2 className="cart-subtitle">
            {cartItems.length === 0
              ? ""
              : "Voici vos événements sélectionnés :"}
          </h2>
        </div>
        {/* Render CartItems */}
        <CartItems items={cartItems} onRemove={handleRemoveItem} />
      </div>
      <div className="checkout-section">
          <button className="checkout-button" onClick={handleCheckout}>Passer la commande</button>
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

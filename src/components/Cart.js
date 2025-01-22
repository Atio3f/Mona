import React, { useState, useEffect, useContext, useRef } from "react";
import Monument from "../models/Monument";
import MonumentCard from "../components/MonumentCard";
import CartItems from "../components/CartItems";
import "../css/Cart.css";
import { useNavigate } from "react-router-dom";
import Panier from "../models/Panier";
import { AuthContext } from "../components/AuthContext";

const Cart = () => {
  const [monumentList, setMonumentList] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const suggestionsRef = useRef(null);
  const autoScrollInterval = useRef(null);

  
  useEffect(() => {
    const fetchMonuments = async () => {
      try {
        const monuments = await Monument.fetchAll();
        setMonumentList(monuments);
      } catch (error) {
        console.error("Erreur lors du chargement des monuments :", error);
      }
    };

    fetchMonuments();
  }, []);

  
  useEffect(() => {
    if (!user) return;

    const fetchCartItems = async () => {
      try {
        const response = await Panier.fetchByUserId(user.id);
        if (!response.ok) throw new Error(`Erreur HTTP : ${response.status}`);
        const apiCartItems = await response.json();
        setCartItems(apiCartItems);
      } catch (error) {
        console.error("Erreur lors de la récupération des données du panier :", error);
      }
    };

    fetchCartItems();
  }, [user]);

  
  useEffect(() => {
    startAutoScroll(1);
    return stopAutoScroll;
  }, []);

  const handleMonumentClick = (monument) => {
    navigate(`/monument/${monument.id}`);
  };

  
  const handleMiddleMouseScroll = (e) => {
    if (e.button !== 1) return;

    const container = suggestionsRef.current;
    let startX = e.pageX;
    let scrollLeft = container.scrollLeft;

    const onMouseMove = (event) => {
      const dx = event.pageX - startX;
      container.scrollLeft = scrollLeft - dx;
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      container.style.cursor = "";
    };

    e.preventDefault();
    container.style.cursor = "grabbing";
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  
  const startAutoScroll = (speed = 1) => {
    const container = suggestionsRef.current;
    autoScrollInterval.current = setInterval(() => {
      if (container.scrollLeft + container.offsetWidth >= container.scrollWidth) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += speed;
      }
    }, 20);
  };

  const stopAutoScroll = () => {
    clearInterval(autoScrollInterval.current);
  };

  return (
    <div className="cart-page">
      <div className="cart-main-content">
        <div className="cart-title-section">
          <h1 className="cart-title">Panier</h1>
        </div>
        <CartItems
          items={cartItems}
          onRemove={(id) => setCartItems(cartItems.filter((item) => item.id !== id))}
        />
      </div>

      <div className="cart-suggestions-section">
        <h3>Suggestions</h3>
        <div
          className="cart-suggestions"
          ref={suggestionsRef}
          style={{ overflow: "hidden", whiteSpace: "nowrap", cursor: "grab" }}
          onMouseDown={handleMiddleMouseScroll}
          onMouseEnter={stopAutoScroll}
          onMouseLeave={() => startAutoScroll(1)}
        >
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
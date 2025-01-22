import React, { useState, useEffect, useContext } from "react";
import Monument from "../models/Monument";
import MonumentCard from "../components/MonumentCard";
import CartItems from "../components/CartItems"; // Import the new CartItems component.
import "../css/Cart.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import CONFIG from "../config/config";
import Panier from "../models/Panier";
import EvenementDetail from "../models/EvenementDetail";
import { AuthContext } from "../components/AuthContext";

const Cart = () => {
  const [monumentList, setMonumentList] = useState([]);
  const [lieu, setLieu] = useState(null);
  const [evenement, setEvenement] = useState(null);
  const [error, setError] = useState(null);
  const [cartItems, setCartItems] = useState([]); // State for cart items.
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const {user} = useContext(AuthContext);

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
  }, []);

  // Fetch cart items from API and localStorage.
  useEffect(() => {
    if (!user) return; // Ensure user is available
    console.log("Fetching cart items for user:", user.id); // Log user ID for debugging
  
    const fetchCartItems = async () => {
      try {
        console.log("Fetching cart items for user:", user.id); // Log the user ID to check which user's cart is being fetched.
        
        const response = await Panier.fetchByUserId(user.id);
        console.log("API Response Status:", response.status); // Log the status of the API response.
        console.log("API Response Headers:", response.headers); // Log the headers for debugging if necessary.
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP ! statut : ${response.status}`);
        }
    
        const apiCartItems = await response.json();
        console.log("Cart items fetched:", apiCartItems); // Log the fetched cart items to verify the data structure.
        
        if (apiCartItems && apiCartItems.length > 0) {
          console.log("Cart contains items:", apiCartItems.length); // Log how many items are in the cart.
        } else {
          console.log("No items found in the cart.");
        }
    
        setCartItems(apiCartItems);
      } catch (error) {
        console.error("Erreur lors de la récupération des données du panier :", error);
        alert("Une erreur est survenue lors du chargement du panier.");
      }
    };
  
    fetchCartItems();
  }, [user]);

  // Fetch evenement and monument details after cart items are fetched.
  useEffect(() => {
    if (cartItems.length === 0) return; // Ensure cartItems is not empty

    const fetchDetails = async () => {
      const updatedCartItems = [];

      for (const item of cartItems) {
        const evenementId = item.id_evenement;
        const monumentId = item.id_monument;

        try {
          // Fetch evenement details
          const eventDetail = await EvenementDetail.fetchByEvenementId(evenementId);
          if (!eventDetail || !eventDetail.id_monument) {
            throw new Error("Event details or monument ID is missing.");
          }

          // Fetch monument details
          const monumentDetail = await Monument.fetchDetailsByMonumentId(monumentId);
          if (!monumentDetail || !monumentDetail.name) {
            throw new Error("Monument details missing.");
          }

          // Create the structure for cart item
          updatedCartItems.push({
            id: item.id,
            monumentName: monumentDetail.name,
            evenementType: eventDetail.type,
            evenementDateDebut: eventDetail.date_debut,
            monumentImage: monumentDetail.image,
            evenementPrice: eventDetail.price,
          });
        } catch (error) {
          console.error("Erreur lors de la récupération des détails:", error);
          setError("Une erreur est survenue lors de la récupération des détails.");
        }
      }

      setCartItems(updatedCartItems);
    };

    fetchDetails();
  }, [cartItems]);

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
    
    try {
      // Step 1: Post reservation
      const reservationResponse = await fetch(`${CONFIG.BASE_URL}reservation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date: new Date().toISOString(), // Use current date/time
          id_evenement: this.id_evenement,
          id_utilisateur: this.id_utilisateur,
        }),
      });
  
      if (!reservationResponse.ok) {
        const error = await reservationResponse.json();
        alert("Erreur lors de la réservation : " + error.message);
        return; // Stop further execution on failure
      }
  
      alert("Données de réservation insérées avec succès !");
    } catch (error) {
      console.error("Error during reservation:", error);
      alert("Une erreur s'est produite lors de la réservation.");
      return;
    }
  
    try {
      // Step 2: Delete cart items
      const deleteResponse = await fetch(`${CONFIG.BASE_URL}panier`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id_evenement: this.id_evenement,
          id_utilisateur: this.id_utilisateur,
        }),
      });
  
      if (!deleteResponse.ok) {
        const error = await deleteResponse.json();
        alert("Erreur lors de la suppression du panier : " + error.message);
        return; // Stop further execution on failure
      }
  
      alert("Données de panier supprimées avec succès !");
    } catch (error) {
      console.error("Error during cart deletion:", error);
      alert("Une erreur s'est produite lors de la suppression du panier.");
      return;
    }
  
    // Step 3: Clear frontend state
    setCartItems([]);
    localStorage.removeItem("cartItems");
    alert("Panier vidé avec succès !");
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

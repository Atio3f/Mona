import React, { useState, useEffect, useContext, useRef } from "react";
import Monument from "../models/Monument";
import EvenementCard from "../components/EvenementCard";
import CartItemsList from "../components/CartItems";
import "../css/Cart.css";
import { useNavigate } from "react-router-dom";
import Panier from "../models/Panier";
import { AuthContext } from "../components/AuthContext";
import EvenementDetail from "../models/EvenementDetail";
import ParcheminPopup from "./ParcheminPopup";

const Cart = () => {
  const [evenementList, setEvenementList] = useState([]);
  const [cartItems, setCartItems] = useState([]); // State for cart items.
  const [loading, setLoading] = useState(true); // State for loading animation
  const [error, setError] = useState(null);
  const [cartItemQuantity, setCartItemQuantity] = useState();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const suggestionsRef = useRef(null);
  const autoScrollInterval = useRef(null);

  const reservation = () => {
    navigate("/profile");
  };

  const continuer = () => {
    navigate("/event");
  };

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const handleOpenPopup = () => setIsPopupOpen(true);
  const handleClosePopup = () => setIsPopupOpen(false);
  
  useEffect(() => {
    const fetchEvenements = async () => {
      try {
        const evenements = await EvenementDetail.fetchAll();
        setEvenementList(evenements);
      } catch (error) {
        console.error("Erreur lors du chargement des evenements :", error);
      }
    };

    fetchEvenements();
  }, []);

  // Fetch cart items.
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    } 

    const fetchCartItems = async () => {
      setLoading(true); // Start loading animation
      try {
        const apiCartItems = await Panier.fetchByUserId(user.id);
        if (apiCartItems && apiCartItems.length > 0) {
          const updatedCartItems = await Promise.all(
            apiCartItems.map(async (item) => {
              const eventDetail = await EvenementDetail.fetchByEvenementId(item.id_evenement);
              const monumentDetail = await Monument.fetchHistByMonumentId(item.id_monument);
              console.log(item.id);
              return {
                id: item.id,
                name: monumentDetail.name,
                eventTitle: eventDetail.titre !== undefined ? eventDetail.titre : false,
                date: eventDetail.date_debut,
                image: monumentDetail.photoUrl,
                price: eventDetail.prix,
                id_evenement: eventDetail.id,
                isUserProfileView: false,
              };
            })
          );
          setCartItemQuantity(apiCartItems[0]);
          setCartItems(updatedCartItems);
        } else {
          setCartItems([]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données du panier :", error);
        setError("Une erreur est survenue lors de la récupération des détails.");
      } finally {
        setLoading(false); // Stop loading animation
      }
    };
    

    fetchCartItems();
  }, [user]);

  const handleRemoveItem = async (itemId) => {
    try {
        console.log("Début du processus de suppression pour l'élément ID :", itemId);

        // Appel à la méthode deleteByCartId pour supprimer l'élément côté serveur
        console.log(cartItems);
        await Panier.deleteByCartId(itemId);

        // Mise à jour de l'état local en filtrant l'élément supprimé
        setCartItems(cartItems.filter((item) => {
            return item.id !== itemId;
        }));
        console.log("Suppression côté serveur réussie.");

        // Suppression de l'élément du sessionStorage
        const sessionKey = `cartItem_${itemId}`; // Define a session key pattern
        if (sessionStorage.getItem(sessionKey)) {
            sessionStorage.removeItem(sessionKey);
            console.log(`Élément avec ID ${itemId} supprimé de sessionStorage.`);
        } else {
            console.log(`Aucun élément trouvé dans sessionStorage avec la clé ${sessionKey}.`);
        }

    } catch (error) {
        console.error("Erreur lors de la suppression de l'élément :", error);
        // Vous pouvez afficher un message d'erreur à l'utilisateur ici.
    }
  };

  const handleUpdatePanier = async (filtered_item) => {
    setCartItemQuantity(filtered_item)
  };

const handleCheckout = async () => {
  try {
    // Update all cart items
    for (const item of cartItems) {
      console.log("Updating panier with item:", cartItemQuantity);
      const response = await Panier.update(cartItemQuantity);
      console.log("API Response:", response);
    }
    // Proceed with checkout
    await Panier.handleCheckout(user.id);

    // Remove cart items from sessionStorage
    cartItems.forEach(item => {
      const sessionKey = `cartItem_${item.id}`;
      if (sessionStorage.getItem(sessionKey)) {
        sessionStorage.removeItem(sessionKey);
        console.log(`Élément avec ID ${item.id} supprimé de sessionStorage.`);
      }
    });

    // Clear cart items from state
    setCartItems([]);
  } catch (error) {
    console.error("Erreur lors de la validation :", error);
  }
};

  
  useEffect(() => {
    startAutoScroll(1);
    return stopAutoScroll;
  }, []);

  const handleEvenementClick = (evenement) => {
    navigate(`/evenement/${evenement.id}`);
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
          <h2 className="cart-subtitle">
            {cartItems.length === 0 && !loading
              ? ""
              : "Voici vos événements sélectionnés :"}
          </h2>
        </div>
        {loading ? (
          <div className="loading-animation">Chargement...</div>
        ) : (
          <CartItemsList items={cartItems} onRemove={handleRemoveItem} isUserProfileView={false} onUpdatePanier={handleUpdatePanier} />
        )}
      </div>
      <div className="checkout-section">
        <button className="checkout-button" onClick={handleCheckout}>
          Passer la commande
        </button>
      </div>

      <div className="cart-suggestions-section">
        <h3>Suggestions</h3>
        <div
          className="cart-suggestions"
          ref={suggestionsRef}
          onMouseDown={handleMiddleMouseScroll}
          onMouseEnter={stopAutoScroll}
          onMouseLeave={() => startAutoScroll(1)}
        >
          {evenementList.length > 0 ? (
            evenementList.map((evenement) => (
              <EvenementCard
                key={evenement.id}
                event={evenement}
                onClick={() => handleEvenementClick(evenement)}
                className="cart-suggest-event"
              />
            ))
          ) : (
            <p>Aucune suggestion disponible.</p>
          )}
        </div>
      </div>
      {isPopupOpen && (
        <ParcheminPopup
          isOpen={isPopupOpen}
          title="Achats confirmés."
          content={
            <div>
              <div className="popup-buttons">
                <button className="confirm-button" onClick={reservation}>
                  Voir mes réservations.
                </button>
                <button className="cancel-button" onClick={continuer}>
                  Continuer mes achats.
                </button>
              </div>
            </div>
          }
          onClose={handleClosePopup}
        />
      )}
    </div>
  );
};


export default Cart;

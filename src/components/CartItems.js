import React, { useEffect, useState, useContext } from "react";
import { FaTrash, FaShare } from "react-icons/fa";
import PropTypes from "prop-types";
import "../css/CartItems.css"; 
import Panier from "../models/Panier";import { use } from "react";
import { GiPositionMarker } from "react-icons/gi";
import Monument from "../models/Monument";
import { AuthContext } from "../components/AuthContext";
import MonumentDetail from "../models/MonumentDetail";

const CartItemsList = ({ items, onRemove, isUserProfileView, onUpdatePanier }) => {  const [inputValues, setInputValues] = useState(
    items.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );
  const [monumentAdresse, setMonumentAdresse] = useState();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchAdresse = async () => {
      if (!user) {
        const monuName = await Monument.fetchByName(items.name);
        console.log("monuName : " + monuName);
        const adresse = await MonumentDetail.fetchByMonumentId(monuName.id);
        console.log("adresse : " + adresse);
        setMonumentAdresse(adresse.adresse);
      }
    } 
    fetchAdresse();
  }, [user, items]);

  const handleInputChange = (id, value) => {
    if (isUserProfileView) return;
    const filtered_item = items.find((item) => item.id === id);
    const numericValue = parseInt(value, 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      filtered_item.nb_tickets = numericValue;
      console.log("filtered : " + filtered_item.nb_tickets);
      setInputValues((prev) => ({ ...prev, [id]: numericValue }));
      onUpdatePanier(filtered_item); // Call the passed callback
    }
  };

  const [copied, setCopied] = useState(false);

  const handleShareClick = (itemId) => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText("http://localhost:3000/evenement/" + itemId)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);})
        .catch((err) => {
          console.error("Erreur lors de la copie du lien :", err);
        });
    } else {
      console.error("La fonctionnalité de copie n'est pas supportée par ce navigateur.");
    }
  };

  return (
    <div className="cart-items-list">
      {items.length === 0 ? (
        <p className="empty-cart-message">Votre panier est vide.</p>
      ) : (
        items.map((item) => {
          const modifiedPrice = item.price * (inputValues[item.id] || 1);
          return (
            <div key={item.id} className="cart-item">
              <div className="item-image-container">
                <img
                  src={item.image}
                  alt={item.name}
                />
              </div>
              <p className="evenement-address">
                <GiPositionMarker /> {monumentAdresse || "Adresse non spécifiée"}
              </p>
              <div className="item-details">
                <div className="horizontal-details">
                <h3 className="item-type">{item.eventTitle + " • "}</h3>
                <p className="item-price">{Number((modifiedPrice).toFixed(2))}€</p>
                </div>
                <p className="item-date">{item.date}</p>
                <h4 className="item-name">{item.name}</h4>
              </div>
              <p>Quantité : </p>
              <input
                className="item-quantity"
                type="number"
                value={inputValues[item.id]}
                onChange={(e) => handleInputChange(item.id, e.target.value)}
                placeholder={item.nb_tickets}
                min="1"
                disabled={isUserProfileView}
              />
              <div className="share-button-container">
                <FaShare
                  className="icon share-icon"
                  onClick={() => handleShareClick(item.id_evenement)}
                  title="Partager"
                />
                {copied && (
                  <span className={`copied-message ${copied ? "show" : ""}`}>
                    Lien copié !
                  </span>
                )}
              </div>
              <FaTrash
                className="icon trash-icon"
                onClick={() => onRemove(item.id)}
                title="Supprimer"
              />
            </div>
          );
        })
      )}
    </div>
  );
};

CartItemsList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      EventTitle: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      price: PropTypes.string.isRequired,
      id_evenement: PropTypes.number.isRequired,
      isUserProfileView: PropTypes.bool.isRequired,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
  onUpdatePanier: PropTypes.func.isRequired,
};

export default CartItemsList;
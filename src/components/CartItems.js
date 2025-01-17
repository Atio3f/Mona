import React, { useState } from "react";
import { FaTrash, FaShare } from "react-icons/fa";
import PropTypes from "prop-types";
import "../css/CartItems.css"; // Import the updated CSS file

const CartItemsList = ({ items, onRemove }) => {
  const [inputValues, setInputValues] = useState(
    items.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );

  const handleInputChange = (id, value) => {
    const numericValue = parseInt(value, 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      setInputValues((prev) => ({ ...prev, [id]: numericValue }));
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
              <div className="item-details">
                <div className="horizontal-details">
                <h3 className="item-type">{item.type + " • "}</h3>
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
                placeholder="1"
                min="1"
              />
              <FaShare
                className="icon share-icon"
                onClick={() => onRemove(item.id)}
                title="Partager"
              />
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
      type: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default CartItemsList;

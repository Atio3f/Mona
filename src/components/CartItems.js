import React, { useState } from "react";
import { FaTrash, FaShare } from "react-icons/fa";
import PropTypes from "prop-types";
import "../css/CartItems.css"; // Optional: Add specific styling for this component.

const CartItems = ({ items, onRemove }) => {
  // State to track numeric input for each item
  const [inputValues, setInputValues] = useState(
    items.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );

  const handleInputChange = (id, value) => {
    // Validate the input as a number and prevent anything other than integers
    const numericValue = parseInt(value, 10);
    
    // Only update the value if it's a valid number
    if (!isNaN(numericValue) && numericValue > 0) {
      setInputValues((prev) => ({ ...prev, [id]: numericValue }));
    }
  };

  return (
    <div className="cart-items-container">
      {items.length === 0 ? (
        <p className="empty-cart">Votre panier est vide.</p>
      ) : (
        items.map((item) => {
          const modifiedPrice = item.price * (inputValues[item.id] || 1); // Default to 1 if input is invalid
          return (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img
                  src={item.image}
                  alt={"Monument A"}
                />
              </div>
              <div className="item-details">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-price">{modifiedPrice}€</p>
              </div>
              <p>Quantité : </p>
              <input
                type="number" // Keeps the input as a number type
                value={inputValues[item.id]}
                onChange={(e) => handleInputChange(item.id, e.target.value)}
                style={{ width: "80px", padding: "5px" }}
                placeholder="1"
                min="1" // Restrict negative values
              />
              <FaTrash
                className="icon trash-icon"
                onClick={() => onRemove(item.id)}
                title="Supprimer"
              />
              <FaShare
                className="icon share-icon"
                onClick={() => onRemove(item.id)}
                title="Partager"
              />
            </div>
          );
        })
      )}
    </div>
  );
};

CartItems.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default CartItems;

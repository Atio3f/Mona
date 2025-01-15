import React, { useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";

const AchatView = () => {
  const { user, logout } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div>
      <h1>Page d'Achat</h1>
      <p>Bienvenue sur la page d'achat.</p>
      {user ? (
        <div>
          <p>Connecté en tant que {user.name}</p>
          <button onClick={logout}>Déconnexion</button>
          <div>
            <h2>Panier</h2>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item}{" "}
                  <button onClick={() => removeFromCart(index)}>Retirer</button>
                </li>
              ))}
            </ul>
            <button onClick={() => addToCart("Nouvel Article")}>
              Ajouter un article
            </button>
          </div>
        </div>
      ) : (
        <p>Veuillez vous connecter pour accéder au panier.</p>
      )}
    </div>
  );
};

export default AchatView;

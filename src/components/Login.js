import React, { useState } from "react";
import "../css/Login.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import User from "../models/User";
import Role from "../models/Role";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Simuler des données utilisateur et rôle
    const simulatedRole = new Role(
      1,
      "gestionnaire",
      "Gestionnaire des monuments"
    );

    const simulatedUser = new User(
      1,
      username, // Nom d'utilisateur saisi
      "user@example.com", // Email fictif
      "hashed_password", // Mot de passe haché fictif
      simulatedRole.id,
      new Date(), // Date de création fictive
      new Date() // Dernière connexion fictive
    );

    // Associer le rôle simulé à l'utilisateur
    simulatedUser.setRole(simulatedRole);

    console.log("Utilisateur connecté :", simulatedUser);
    console.log("Rôle de l'utilisateur :", simulatedRole);

    // Simuler un message de bienvenue
    setMessage(`Bienvenue, ${simulatedUser.username}`);
    setMessageType("success");
  };

  return (
    <div className="login-container">
      <h1>Connexion</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Se connecter</button>
      </form>
      {message && <p className={`message ${messageType}`}>{message}</p>}
    </div>
  );
};

export default Login;

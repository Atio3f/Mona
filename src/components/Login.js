import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";
import { AuthContext } from "../components/AuthContext";
import logo from "../data/logo.png";
import texte from "../data/TexteMona.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false); // Gère l'état d'erreur pour les deux champs
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      const result = await login(username, password);
      if (result.success) {
        navigate("/home");
      } else {
        setError(true); // Active la bordure rouge énorme
        setPassword(""); // Vide uniquement le champ mot de passe
        setErrorMessage(result.message || "Identifiants incorrects."); // Message d'erreur
      }
    } else {
      setErrorMessage("Veuillez remplir tous les champs.");
      setError(true); // Active la bordure rouge énorme si champs vides
    }
  };

  return (
      <div className="login-wrapper">
        <div className="login-container">
          <div className="logo-and-text">
            <img src={logo} alt="Logo" className="login-logo" />
            <img src={texte} alt="Mona" className="app-title-text" />
          </div>
          <p className="login-context">
            Connectez-vous pour accéder à votre espace personnel ou continuer en
            tant qu'invité.
          </p>
          <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Nom d'utilisateur"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError(false); // Supprime l'erreur dès qu'une modification est effectuée
                }}
                className={error ? "input-error" : ""} // Applique la bordure rouge énorme si erreur
                required
            />
            <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false); // Supprime l'erreur dès qu'une modification est effectuée
                }}
                className={error ? "input-error" : ""} // Applique la bordure rouge énorme si erreur
                required
            />
            {errorMessage && <p className="message error">{errorMessage}</p>}
            <button type="submit" className="boutton-pas-discret">
              Se connecter
            </button>
          </form>
        </div>
      </div>
  );
};

export default Login;

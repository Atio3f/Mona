import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";
import { AuthContext } from "../components/AuthContext";
import logo from "../data/logo.png";
import texte from "../data/TexteMona.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState(""); // Pour afficher un message d'information
  const { login, user } = useContext(AuthContext); // Supposons que `user` contient les infos utilisateur
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }

    try {
      const result = await login(username, password);
      if (result.success) {
        navigate("/home");
      } else {
        setErrorMessage(result.message || "Identifiants incorrects.");
        setPassword(""); // Vide uniquement le champ mot de passe
      }
    } catch (err) {
      setErrorMessage("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  const handleProfileClick = () => {
    if (user?.role === "MonumentManager") {
      navigate("/myMonuments");
    } else {
      setInfoMessage("La route /myEvenement est en cours de développement.");
    }
  };

  const handleRegisterClick = () => {
    navigate("/register");
  }

  const disconnected = (e) => {
    e.preventDefault();
    navigate("/home");
  };
  
  const clearError = () => setErrorMessage(""); // Réinitialise le message d'erreur
  const clearInfo = () => setInfoMessage(""); // Réinitialise le message d'information

  return (
      <div className="login-wrapper">
        <div className="login-container">
          {/* Logo et texte */}
          <div className="logo-and-text">
            <img src={logo} alt="Logo" className="login-logo" />
            <img src={texte} alt="Mona" className="app-title-text" />
          </div>

          <p className="login-context">
            Connectez-vous pour accéder à votre espace personnel ou continuer en tant qu'invité.
          </p>

          {/* Formulaire de connexion */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <input
                  type="text"
                  placeholder="Nom d'utilisateur"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    clearError(); // Supprime l'erreur dès qu'une modification est effectuée
                  }}
                  className={errorMessage ? "input-error" : ""}
                  aria-invalid={!!errorMessage}
                  required
              />
            </div>
            <div className="input-group">
              <input
                  type="password"
                  placeholder="Mot de passe"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError(); // Supprime l'erreur dès qu'une modification est effectuée
                  }}
                  className={errorMessage ? "input-error" : ""}
                  aria-invalid={!!errorMessage}
                  required
              />
            </div>

            {/* Message d'erreur */}
            {errorMessage && <p className="message error">{errorMessage}</p>}

            {/* Bouton de connexion */}
            <button type="submit" className="boutton-pas-discret">
              Se connecter
            </button>
          </form>
          <form onSubmit={disconnected}>
          <button className="boutton-pas-discret" onClick={handleRegisterClick}>
            S'inscrire
            </button>

            <button type="submit" className="boutton-discret">
              Continuer sans se connecter
            </button>
          </form>
     
          {/* Icône de profil */}
          <div className="profile-icon" onClick={handleProfileClick}>
            <i className="fas fa-user-circle"></i>
          </div>

          {/* Message d'information */}
          {infoMessage && (
              <div className="info-popup">
                <p>{infoMessage}</p>
                <button onClick={clearInfo}>OK</button>
              </div>
          )}
        </div>
      </div>
  );
};

export default Login;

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
  const { login } = useContext(AuthContext);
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

  const clearError = () => setErrorMessage(""); // Réinitialise le message d'erreur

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
        </div>
      </div>
  );
};

export default Login;

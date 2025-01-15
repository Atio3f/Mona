import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Register.css";
import logo from "../data/logo.png"; // Importer le logo
import texte from "../data/TexteMona.png";

const Register = () => {
    const [prenom, setprenom] = useState("");
    const [nom, setLastName] = useState("");

    const [email, setEmail] = useState("");
    const [birthDate, setBirthDate] = useState("");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState("");

    const login = (e) => {
      e.preventDefault();
      navigate("/login");
    };

    const textToDate = () => {

        const input = document.querySelector('.date-input');

        input.type = "date";

    }


    const dateToText = () => {

      const input = document.querySelector('.date-input');

      input.type = "text";

  }



  const handleRegister = async (e) => {
    e.preventDefault();

    // Validation des champs
    if (!prenom || !nom || !email || !birthDate || !password || !confirmPassword) {
      setErrorMessage("Tous les champs sont obligatoires.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      // Envoi de la requête POST pour créer un utilisateur
      const response = await fetch("http://82.165.56.139/MonaApi/data/tmp/api.php/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login: email,
          mdp: password,
          email: email,
          nom: nom,
          prenom: prenom,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Succès : redirection ou affichage d'un message de succès
        alert("Utilisateur créé avec succès !");
        navigate("/login");
      } else {
        // Gestion des erreurs côté serveur
        setErrorMessage(data.message || "Une erreur s'est produite.");
      }
    } catch (error) {
      // Gestion des erreurs réseau ou autres
      setErrorMessage("Erreur de connexion au serveur. Veuillez réessayer plus tard.");

    }
  };




    return (
      <div className="register-wrapper">
        <div className="register-container">
          <h2>Inscription</h2>
          <form onSubmit={handleRegister}>
            <div style={{ display: "flex", gap: "1rem" }}>
              <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => setprenom(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Nom"
                value={nom}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <input
                type="email"
                placeholder="Adresse e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                className="date-input"
                placeholder="Date de naissance"
                onFocus={textToDate}
                onBlur={dateToText}
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {errorMessage && <p className="message error">{errorMessage}</p>}
            <button type="submit" className="boutton-pas-discret">
              S'inscrire
            </button>
          </form>

          <p className="register-context">
            Vous possédez déjà un compte ?
          </p>

          <button className="boutton-connexion" onClick={login}>
              Connexion
          </button>

        </div>
      </div>
    );
};

export default Register;
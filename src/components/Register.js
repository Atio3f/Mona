import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Register.css";
import logo from "../data/logo.png"; // Importer le logo
import texte from "../data/TexteMona.png";

const Register = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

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


    return (
      <div className="register-wrapper">
        <div className="register-container">
          <h2>Inscription</h2>
          <form>
            <div style={{ display: "flex", gap: "1rem" }}>
              <input
                type="text"
                placeholder="Prénom"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Nom"
                value={lastName}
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
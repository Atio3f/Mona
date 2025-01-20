import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Register.css";
import logo from "../data/logo.png"; // Importer le logo
import texte from "../data/TexteMona.png";
import CONFIG from "../config/config";

const Register = () => {
  const [prenom, setprenom] = useState("");
  const [nom, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [siret, setSiret] = useState(""); // Ajout de l'état pour le SIRET
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handleRoleChange = (e) => {
      setRole(e.target.value);
  };

  const login = (e) => {
      e.preventDefault();
      navigate("/login");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Log des données du formulaire
    console.log("Données du formulaire :");
    console.log("Prénom:", prenom);
    console.log("Nom:", nom);
    console.log("Email:", email);
    console.log("Date de naissance:", birthDate);
    console.log("Mot de passe:", password);
    console.log("Confirmer le mot de passe:", confirmPassword);
    console.log("Rôle:", role);
    if (role === "3") {
        console.log("Numéro de SIRET:", siret);
    }



    // Validation des champs
    if (!prenom || !nom || !email || !birthDate || !password || !confirmPassword || !role) {
        setErrorMessage("Tous les champs sont obligatoires.");
        return;
    }

    if (password !== confirmPassword) {
        setErrorMessage("Les mots de passe ne correspondent pas.");
        return;
    }

    if (!acceptPolicy) {
        setErrorMessage("Vous devez accepter la politique de confidentialité !");
    }

    try {
        // Construction de la requête
        const requestBody = {
            login: email,
            mdp: password,
            email: email,
            nom: nom,
            prenom: prenom,
            role: role,
        };

        // Si le rôle est "3" (prestataire), on ajoute le numéro de SIRET
        if (role == 3 && siret) {
            requestBody.siret = siret;
        }

        // Envoi de la requête POST pour créer un utilisateur
        const response = await fetch(`${CONFIG.BASE_URL}utilisateur`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json();

        if (response.ok) {
            if (role == 3) {
                navigate("/devenirPrestataire");
            } else {
                alert("Utilisateur créé avec succès !");
                navigate("/login");
            }
        } else {
            setErrorMessage(data.message || "Une erreur s'est produite.");
        }
    } catch (error) {
        setErrorMessage("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
};


  return (
      <div className="register-wrapper">
          <div className="register-container">
              <h2>Inscription</h2>
              <form onSubmit={handleRegister}>
                  <div className="register-line">
                    <div className="label-field">
                    <label>Prénom</label>
                      <input
                          type="text"
                          value={prenom}
                          onChange={(e) => setprenom(e.target.value)}
                          required
                      />
                    </div>

                    <div className="label-field">
                    <label>Nom</label>
                      <input
                          type="text"
                          value={nom}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                      />
                    </div>
                      
                      
                  </div>

                  <div className="register-line">
                      <div className="label-field">
                      <label>E-mail</label>
                      <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                      />
                      </div>
                      <div>
                        <label>Date de naissance</label>
                      <input
                          type="date"
                          className="date-input"
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          required
                      />
                      </div>
                  </div>

                  <label>Mot de Passe</label>
                  <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                  />
                  <label>Confirmer le mot de passe</label>
                  <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                  />
<p>Sélectionnez votre rôle :</p>
                  <div className="checkbox-group">
                      
                      <label className="checkbox-container">
<input
                              type="radio"
                              name="role"
                              value="1"
                              checked={role === "1"}
                              onChange={handleRoleChange}
                          />
                          Client
                          
                      </label>
                      <label className="checkbox-container">
                      <input
                              type="radio"
                              name="role"
                              value="3"
                              checked={role === "3"}
                              onChange={handleRoleChange}
                          />
                          Prestataire
                      </label>
                      <label className="checkbox-container">
                        <input
                              type="radio"
                              name="role"
                              value="2"
                              checked={role === "2"}
                              onChange={handleRoleChange}
                          />
                          Propriétaire
                          
                      </label>
                  </div>

                  {role === "3" && (
                      <div>
                          <label>Numéro de SIRET</label>
                          <input
                              type="text"
                              value={siret}
                              onChange={(e) => setSiret(e.target.value)}
                              required={role === "3"}
                          />
                      </div>
                  )}

<div className="policy-checkbox">
            <label>
              <input
                type="checkbox"
                checked={acceptPolicy}
                onChange={(e) => setAcceptPolicy(e.target.checked)}
              />
              J'accepte que mes informations soient utilisées conformément à la
              politique de confidentialité.
            </label>
          </div>

                  {errorMessage && <p className="message error">{errorMessage}</p>}
                  <button type="submit" className="boutton-pas-discret">
                      S'inscrire
                  </button>
              </form>

          </div>
          <p className="register-context">Vous possédez déjà un compte ?</p>
              <button className="boutton-connexion" onClick={login}>Connexion</button>
      </div>
  );
};


export default Register;
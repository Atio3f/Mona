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
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState("4");
    const [siret, setSiret] = useState(""); // État pour le numéro de SIRET

    const [errorMessage, setErrorMessage] = useState("");
    const [ageConfirmation, setAgeConfirmation] = useState(false);
    const [privacyPolicy, setPrivacyPolicy] = useState(false);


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
    if (!prenom || !nom || !email || !birthDate || !password || !confirmPassword || !selectedRole) {
      setErrorMessage("Tous les champs sont obligatoires.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    if (!ageConfirmation || !privacyPolicy) {
      setErrorMessage("Vous devez accepter les conditions pour vous inscrire.");
      return;
    }

    try {
      // Envoi de la requête POST pour créer un utilisateur
      const response = await fetch(`${CONFIG.BASE_URL}/utilisateur`, {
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
          role: selectedRole,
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
      <div style={{ display: "flex", gap: "1rem", flexDirection: "column", alignItems: "center" }}>
        <div className="register-line">
        {/* Prénom */}
        <div className="label-input">
          <label htmlFor="prenom" style={{ display: "block", marginBottom: "0.3rem" }}>
            Prénom
          </label>
          <div className="input-container">
          <input
            type="text"
            id="prenom"
            value={prenom}
            onChange={(e) => setprenom(e.target.value)}
            className="input-register-form"
            required
          />
          <span className="info-icon" data-tooltip="Votre prénom est utilisé pour personnaliser vos interactions dans l'application.">?</span>
          </div>
        </div>

        {/* Nom */}
        <div className="label-input">
          <label htmlFor="nom" style={{ display: "block", marginBottom: "0.3rem" }}>
            Nom
          </label>
          <div className="input-container">

          <input
            type="text"
            id="nom"
            value={nom}
            className="input-register-form"
            onChange={(e) => setLastName(e.target.value)}
            required
          />
                          <span className="info-icon" data-tooltip="Votre nom de famille est utilisé pour personnaliser vos interactions dans l'application.">?</span>
                          </div>

        </div>
        </div>


        <div className="register-line">
        {/* Adresse e-mail */}
        <div>
          <label htmlFor="email" style={{ display: "block", marginBottom: "0.3rem" }}>
            Adresse e-mail
          </label>
          <div className="input-container">

          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-register-form"
            required
          />
                          <span className="info-icon" data-tooltip="Votre e-mail est utilisé pour vous identifier et pour toute communication liée à votre compte.">?</span>
                          </div>

        </div>

        {/* Date de naissance */}
        <div>
          <label htmlFor="birthDate" style={{ display: "block", marginBottom: "0.3rem" }}>
            Date de naissance
          </label>
          <div className="input-container">

          <input
            type="text"
            id="birthDate"
            className="date-input input-register-form"
            onFocus={textToDate}
            onBlur={dateToText}
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
          />
                          <span className="info-icon" data-tooltip="Votre date de naissance est utilisé pour personnaliser vos interactions dans l'application.">?</span>
                          </div>

        </div>
        </div>

        <div className="register-line">
        {/* Mot de passe */}
        <div>
          <label htmlFor="password" style={{ display: "block", marginBottom: "0.3rem" }}>
            Mot de passe
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-register-form"
            required
          />
        </div>

        {/* Confirmer mot de passe */}
        <div>
          <label htmlFor="confirmPassword" style={{ display: "block", marginBottom: "0.3rem" }}>
            Confirmer le mot de passe
          </label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="input-register-form"
            required
          />
        </div>
        </div>

        {/* Rôles */}
        <div className="checkbox-group">
          <p style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>Sélectionnez votre rôle :</p>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", justifyContent:"center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="radio"
                name="role"
                value="4"
                checked={selectedRole === "4"}
                onChange={(e) => setSelectedRole(e.target.value)}
              />
              Visiteur
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="radio"
                name="role"
                value="3"
                checked={selectedRole === "3"}
                onChange={(e) => setSelectedRole(e.target.value)}
              />
              Prestataire
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="radio"
                name="role"
                value="2"
                checked={selectedRole === "2"}
                onChange={(e) => setSelectedRole(e.target.value)}
              />
              Propriétaire
            </label>
          </div>
        </div>

        {/* Champ SIRET (affiché uniquement si "Prestataire" est sélectionné) */}
        {selectedRole === "3" && (
          <div>
            <label htmlFor="siret" style={{ display: "block", marginBottom: "0.3rem" }}>
              Numéro de SIRET
            </label>
            <input
              type="text"
              id="siret"
              placeholder="Entrez votre numéro de SIRET"
              value={siret}
              onChange={(e) => setSiret(e.target.value)}
              required
            />
          </div>
        )}
        
        <div className="chkrow">
            <input
              type="checkbox"
              id="ageConfirm"
              checked={ageConfirmation}
              onChange={(e) => setAgeConfirmation(e.target.checked)}
              required
              />
              <label htmlFor="ageConfirm">
                Je confirme avoir plus de 15 ans
              </label>            
          </div>

<div className="chkrow">
            <input
              type="checkbox"
              id="privacyPolicy"
              checked={privacyPolicy}
              onChange={(e) => setPrivacyPolicy(e.target.checked)}
              required
            />
            <label className="label" htmlFor="privacyPolicy">
              J'accepte que mes informations soient utilisées <br/> conformément à la <Link to="/politique">politique de confidentialité</Link>.
            </label>
          </div>
        

                        



                                

        {errorMessage && <p className="message error">{errorMessage}</p>}
        <button type="submit" className="boutton-pas-discret">
          S'inscrire
        </button>
        </div>
    </form>

      <p className="register-context">Vous possédez déjà un compte ?</p>

      <button className="boutton-connexion" onClick={login}>
        Connexion
      </button>
    </div>
  </div>
    );
};

export default Register;
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../css/DevenirPrestataire.css'
import { AuthContext } from "../components/AuthContext";


const DevenirPrestataire = () => {
  const [siret, setSiret] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [editData, setEditData] = useState({});
  
  useEffect(() => {
    console.log(user);
    if (!user) {
      navigate("/login");
    } else {
      setEditData(user);
    }
  }, [user, navigate]);

  if (!user) return null;
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation du numéro de SIRET
    if (!siret || siret.length !== 14 || isNaN(siret)) {
      setErrorMessage("Veuillez entrer un numéro de SIRET valide (14 chiffres).");
      return;
    }

    try {

      const updatedData = {
        ...editData,
        role: 3, // Met le rôle à 3 pour devenir prestataire
        siret: siret, // Ajoute le numéro de SIRET
      };

      // Requête pour mettre à jour le rôle de l'utilisateur
      const response = await fetch("http://82.165.56.139/MonaApi/data/back/pub/index.php/utilisateur", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({updatedData}),
      });

      const data = await response.json();

      if (response.ok) {
        // Succès : redirection vers la page utilisateur
        alert("Vous êtes maintenant un prestataire !");
        navigate("/profile"); // Remplacez '/user' par la route de votre page utilisateur
      } else {
        // Gestion des erreurs côté serveur
        setErrorMessage(data.message || "Une erreur s'est produite.");
      }
    } catch (error) {
      // Gestion des erreurs réseau ou autres
      setErrorMessage("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  const handleCancel = () => {
    navigate("/profile");
  };

  return (
    <div className="devenir-prestataire-wrapper">
      <div className="devenir-prestataire-container">
        <h2>Devenir Prestataire</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Numéro de SIRET"
            value={siret}
            onChange={(e) => setSiret(e.target.value)}
            required
          />
          {errorMessage && <p className="message error">{errorMessage}</p>}
          <button type="submit" className="boutton-pas-discret">
            Valider
          </button>
          <button type="button" className="boutton-pas-discret" onClick={handleCancel}>
              Annuler
            </button>
        </form>
      </div>
    </div>
  );
};

export default DevenirPrestataire;

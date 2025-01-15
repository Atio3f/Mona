import React from "react";
import { AuthContext } from "../components/AuthContext";
import { useContext } from "react";

const AchatView = () => {
    const { user, logout } = useContext(AuthContext);
  return (
    <div>
      <h1>Page d'Achat</h1>
      <p>Bienvenue sur la page d'achat.</p>
      {user ? (
        <p>connecter</p>
      ) : (
        <div>
          <p>Deconnecter</p>
        </div>
      )}
    </div>
  );
};

export default AchatView;

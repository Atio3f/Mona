import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";
import { AuthContext } from "../components/AuthContext"; // Importer le contexte d'authentification
import logo from "../data/logo.png"; // Importer le logo
import texte from "../data/TexteMona.png";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext); // Récupérer la fonction login depuis le contexte
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username.trim() && password.trim()) {
            login(username, password)
                .then(() => {
                    navigate("/home"); // Redirige vers la page d'accueil après connexion réussie
                })
                .catch(() => {
                    setErrorMessage("Nom d'utilisateur ou mot de passe incorrect.");
                });
        } else {
            setErrorMessage("Veuillez remplir tous les champs.");
        }
    };

    const disconnected = (e) => {

        e.preventDefault();
        navigate("/home");

    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                {/* Logo affiché */}

                <div className="logo-and-text">
                    <img src={logo} alt="Logo" className="login-logo" />

                    <img src={texte} alt="Mona" className="app-title-text" />
                </div>

                
                <p className="login-context">
                    {/*Connectez-vous pour accéder à votre espace personnel et profiter de nos services.*/}
                    Connectez-vous pour accéder à votre espace personnel ou continuer en tant qu'invité.
                </p>
                <form onSubmit={handleSubmit}>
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
                    {errorMessage && <p className="message error">{errorMessage}</p>}
                    <button type="submit" className="boutton-pas-discret">Se connecter</button>
                </form>

                <form onSubmit={disconnected}>
                    <button type="submit" className="boutton-discret">Continuer sans se connecter</button>
                </form>

            </div>
            <footer className="login-footer">
                <p>Besoin d'aide ? Contactez notre support.</p>
            </footer>
        </div>
    );
};

export default Login;

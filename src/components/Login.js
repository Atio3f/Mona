import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";
import { AuthContext } from "../components/AuthContext"; // Importer le contexte d'authentification

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext); // Récupérer la fonction login depuis le contexte
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(username, password); // Appeler la fonction login depuis le contexte
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            navigate("/home"); // Redirige vers la page d'accueil après connexion réussie
        }
    };

    return (
        <div className="login-container">
            <h1>Connexion</h1>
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
                <button type="submit">Se connecter</button>
            </form>
        </div>
    );
};

export default Login;

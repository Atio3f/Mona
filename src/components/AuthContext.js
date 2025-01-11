import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Crée le contexte
export const AuthContext = createContext();

// Fournit le contexte à l'ensemble de l'application
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Vérifie si un utilisateur est déjà connecté via sessionStorage
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (login, password) => {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backJP/api.php/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    login,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                return { success: false, message: data.erreur || "Nom d'utilisateur ou mot de passe incorrect." };
            }

            // Enregistre l'utilisateur dans sessionStorage et met à jour le state
            sessionStorage.setItem("user", JSON.stringify(data.utilisateur));
            setUser(data.utilisateur);

            return { success: true };
        } catch (error) {
            console.error("Erreur lors de la connexion :", error);
            return { success: false, message: "Une erreur est survenue. Veuillez réessayer." };
        }
    };

    const logout = () => {
        // Supprime l'utilisateur de sessionStorage
        sessionStorage.removeItem("user");
        setUser(null);
        navigate("/"); // Redirige vers la page d'accueil ou une page de connexion
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

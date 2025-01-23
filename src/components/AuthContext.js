import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CONFIG from "../config/config";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (login, password) => {
        const data = {"id" : 12, "nom" : "Garfield", "role" : 3};
        sessionStorage.setItem("user", JSON.stringify(data));
            setUser(data);
        /*try {
            const response = await fetch(`${CONFIG.BASE_URL}login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: login, mdp: password }),
            });

            console.log(response);
            const data = await response.json();
            console.log(data);
            if (!response.ok) {
                return { success: false, message: data.erreur || "Nom d'utilisateur ou mot de passe incorrect." };
            }

            sessionStorage.setItem("user", JSON.stringify(data.utilisateur));
            setUser(data.utilisateur);

            return { success: true };
        } catch (error) {
            console.error("Erreur lors de la connexion :", error);
            return { success: false, message: "Une erreur est survenue. Veuillez réessayer." };
        }*/
    };

    const logout = () => {
        sessionStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

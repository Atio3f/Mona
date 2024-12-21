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

    const login = (username, password) => {
        const mockUser = {
            username: "louis",
            password: "1234",
            name: "Louis Martel",
            address: "8 Quai Stéphane Jay",
            birthDate: "12/12/1985",
            email: "louis.martel@email.com",
        };

        if (username === mockUser.username && password === mockUser.password) {
            sessionStorage.setItem("user", JSON.stringify(mockUser));
            setUser(mockUser);
            navigate("/home");
        } else {
            alert("Nom d'utilisateur ou mot de passe incorrect.");
        }
    };

    const logout = () => {
        sessionStorage.removeItem("user");
        setUser(null);
        navigate("/home");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

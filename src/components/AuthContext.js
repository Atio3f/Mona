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
            const response = await fetch('http://82.165.56.139/Mona/loginUser.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ login, password })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            console.log(response);
            const data = await response.json();
            console.log(data);
            if (data.success) {
                // Suppose the server sends back user details upon successful login
                sessionStorage.setItem("user", JSON.stringify(data.user));
                setUser(data.user);
                console.log(data.user);
                navigate("/home");
            } else {
                alert("Nom d'utilisateur ou mot de passe incorrect.");
            }
        } catch (error) {
            console.error('There was an error with the login request:', error);
            alert("Une erreur est survenue. Veuillez réessayer.");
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

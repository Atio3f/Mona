import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CONFIG from "../config/config";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Added loading state
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // Ensure loading completes
  }, []);

  const login = async (login, password) => {
    setLoading(true); // Show loading during login
    try {
      const response = await fetch(`${CONFIG.BASE_URL}login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: login, mdp: password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setLoading(false);
        return {
          success: false,
          message: data.erreur || "Nom d'utilisateur ou mot de passe incorrect.",
        };
      }

      sessionStorage.setItem("user", JSON.stringify(data.utilisateur));
      setUser(data.utilisateur);
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error("Erreur lors de la connexion :", error);
      setLoading(false);
      return { success: false, message: "Une erreur est survenue. Veuillez réessayer." };
    }
  };

  const logout = () => {
    sessionStorage.removeItem("user");
    setUser(null);
    navigate("/login", { replace: true });
  };

  if (loading) {
    // Optional: Replace this with a loading spinner component
    return <div>Chargement...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

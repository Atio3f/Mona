import React, { useState, useEffect } from "react";
import AdminPanel from "../components/AdminPanel";
import ErrorView from "./ErrorView"; // Import du composant ErrorView
import "../css/AdminView.css";

const AdminView = () => {
    const [activeTab, setActiveTab] = useState("users"); // État pour gérer l'onglet actif
    const [currentUser, setCurrentUser] = useState(null); // État pour stocker l'utilisateur
    const [hasAccess, setHasAccess] = useState(true); // État pour vérifier l'accès

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user")); // Récupère l'utilisateur depuis sessionStorage
        if (user && user.role === 1) {
            setCurrentUser(user); // Stocke l'utilisateur s'il a le bon rôle
        } else {
            setHasAccess(false); // Bloque l'accès si le rôle n'est pas correct
        }
    }, []);

    if (!hasAccess) {
        return (
            <ErrorView
                title="Accès refusé"
                message="Vous n'avez pas les permissions nécessaires pour accéder à cette page."
                actionLabel="Retour à l'accueil"
                onActionClick={() => (window.location.href = "/home")}
            />
        );
    }

    return (
        <div className="admin-view">
            {/* Barre de navigation latérale */}
            <nav className="admin-sidebar">
                <ul>
                    <li
                        className={activeTab === "users" ? "active" : ""}
                        onClick={() => setActiveTab("users")}
                    >
                        Utilisateurs
                    </li>
                    <li
                        className={activeTab === "monuments" ? "active" : ""}
                        onClick={() => setActiveTab("monuments")}
                    >
                        Monuments
                    </li>
                    <li
                        className={activeTab === "appropriations" ? "active" : ""}
                        onClick={() => setActiveTab("appropriations")}
                    >
                        Appropriations
                    </li>
                </ul>
            </nav>

            {/* Contenu principal */}
            <div className="admin-content">
                <h2 className="admin-title">Panneau d'administration</h2>
                {activeTab === "users" && <AdminPanel panelType="users" />}
                {activeTab === "monuments" && <AdminPanel panelType="monuments" />}
                {activeTab === "appropriations" && <AdminPanel panelType="appropriations" />}
            </div>
        </div>
    );
};

export default AdminView;

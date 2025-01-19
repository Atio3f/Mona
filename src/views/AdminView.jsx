import React, { useState } from "react";
import AdminPanel from "../components/AdminPanel";
import "../css/AdminView.css";

const AdminView = () => {
    const [activeTab, setActiveTab] = useState("users"); // État pour gérer l'onglet actif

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

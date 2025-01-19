import React from "react";
import "../css/AdminPanel.css";
import UserTable from "./tables/UserTable";
import AppropriationsTable from "./tables/AppropriationsTable"; // Importer le composant approprié

const AdminPanel = ({ panelType }) => {
    return (
        <div className="admin-panel">
            {panelType === "users" && <UserTable />}

            {panelType === "monuments" && (
                <div>
                    <h3>Gestion des monuments</h3>
                    <p>Liste des monuments provenant de la base de données.</p>
                </div>
            )}

            {panelType === "appropriations" && (
                <div>
                    <h3>Demandes d'appropriation</h3>
                    <AppropriationsTable /> {/* Intégrer le composant AppropriationsTable */}
                </div>
            )}
        </div>
    );
};

export default AdminPanel;

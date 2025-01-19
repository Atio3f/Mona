import React from "react";
import "../css/AdminPanel.css";

const AdminPanel = ({ panelType }) => {
    return (
        <div className="admin-panel">
            {panelType === "users" && (
                <div>
                    <h3>Gestion des utilisateurs</h3>
                    <p>Ajoutez, modifiez ou supprimez les utilisateurs.</p>
                </div>
            )}
            {panelType === "monuments" && (
                <div>
                    <h3>Gestion des monuments</h3>
                    <p>Liste des monuments provenant de la base de données.</p>
                </div>
            )}
            {panelType === "appropriations" && (
                <div>
                    <h3>Demandes d'appropriation</h3>
                    <p>Examinez et traitez les demandes d'appropriation de monuments.</p>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;

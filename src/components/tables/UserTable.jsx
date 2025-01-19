import React, { useEffect, useState } from "react";
import Utilisateur from "../../models/Utilisateur";
import Role from "../../models/Role";
import "../../css/UserTable.css";
import { FaUserPlus, FaEdit, FaTrash } from "react-icons/fa";

const UserTable = () => {
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState({});
    const [formData, setFormData] = useState({
        id: "",
        nom: "",
        prenom: "",
        mdp: "",
        date_limite_conservation: "",
        login: "",
        email: "",
        role: "",
    });
    const [isEditing, setIsEditing] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    // Récupération des utilisateurs et des rôles
    useEffect(() => {
        const fetchUsersAndRoles = async () => {
            try {
                const utilisateurs = await Utilisateur.fetchAll();
                setUsers(utilisateurs);

                // Charger les rôles en parallèle
                const rolesMap = {};
                const rolePromises = utilisateurs.map(async (user) => {
                    if (!rolesMap[user.role]) {
                        const roleData = await Role.fetchById(user.role);
                        rolesMap[user.role] = roleData.nom;
                    }
                });

                // Attendre que toutes les promesses des rôles soient résolues
                await Promise.all(rolePromises);
                setRoles(rolesMap);
            } catch (error) {
                console.error("Erreur lors du chargement des utilisateurs ou des rôles :", error);
            }
        };

        fetchUsersAndRoles();
    }, []);

    // Gestion du formulaire
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Ajouter un utilisateur
    const handleAddUser = async () => {
        try {
            await Utilisateur.insert(formData);
            const utilisateurs = await Utilisateur.fetchAll();
            setUsers(utilisateurs);
            setFormData({
                id: "",
                nom: "",
                prenom: "",
                mdp: "",
                date_limite_conservation: "",
                login: "",
                email: "",
                role: "",
            });
            setIsAdding(false);
        } catch (error) {
            console.error("Erreur lors de l'ajout d'un utilisateur :", error);
        }
    };

    // Supprimer un utilisateur
    const handleDeleteUser = async (id) => {
        try {
            await Utilisateur.delete(id);
            const utilisateurs = await Utilisateur.fetchAll();
            setUsers(utilisateurs);
        } catch (error) {
            console.error("Erreur lors de la suppression de l'utilisateur :", error);
        }
    };

    // Modifier un utilisateur
    const handleEditUser = (user) => {
        setIsEditing(true);
        setFormData(user);
    };

    const handleUpdateUser = async () => {
        try {
            await Utilisateur.update(formData);
            const utilisateurs = await Utilisateur.fetchAll();
            setUsers(utilisateurs);
            setFormData({
                id: "",
                nom: "",
                prenom: "",
                mdp: "",
                date_limite_conservation: "",
                login: "",
                email: "",
                role: "",
            });
            setIsEditing(false);
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
        }
    };

    return (
        <div className="user-table-container">
            <div className="user-table-header">
                <h3>Gestion des utilisateurs</h3>
                <FaUserPlus
                    className="add-user-icon"
                    title="Ajouter un utilisateur"
                    onClick={() => setIsAdding(!isAdding)}
                />
            </div>

            {/* Formulaire d'ajout/modification */}
            {(isAdding || isEditing) && (
                <div className="user-form">
                    <input
                        type="text"
                        name="nom"
                        value={formData.nom}
                        placeholder="Nom"
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="prenom"
                        value={formData.prenom}
                        placeholder="Prénom"
                        onChange={handleInputChange}
                    />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        placeholder="Email"
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="login"
                        value={formData.login}
                        placeholder="Login"
                        onChange={handleInputChange}
                    />
                    <input
                        type="password"
                        name="mdp"
                        value={formData.mdp}
                        placeholder="Mot de passe"
                        onChange={handleInputChange}
                    />
                    <input
                        type="date"
                        name="date_limite_conservation"
                        value={formData.date_limite_conservation}
                        placeholder="Date limite conservation"
                        onChange={handleInputChange}
                    />
                    <input
                        type="number"
                        name="role"
                        value={formData.role}
                        placeholder="Rôle"
                        onChange={handleInputChange}
                    />
                    {isEditing ? (
                        <button onClick={handleUpdateUser}>Mettre à jour</button>
                    ) : (
                        <button onClick={handleAddUser}>Ajouter</button>
                    )}
                </div>
            )}

            {/* Tableau des utilisateurs */}
            <table className="user-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Email</th>
                    <th>Login</th>
                    <th>Rôle</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.nom}</td>
                        <td>{user.prenom}</td>
                        <td>{user.email}</td>
                        <td>{user.login}</td>
                        <td>{roles[user.role] || "Chargement..."}</td>
                        <td>
                            <FaEdit
                                className="action-icon edit-icon"
                                title="Modifier"
                                onClick={() => handleEditUser(user)}
                            />
                            <FaTrash
                                className="action-icon delete-icon"
                                title="Supprimer"
                                onClick={() => handleDeleteUser(user.id)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;

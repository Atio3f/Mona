import CONFIG from "../config/config";

class Role {
    constructor({ id, nom }) {
        this.id = id;
        this.nom = nom;
    }

    // Méthode pour récupérer tous les rôles
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}role_utilisateur`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des rôles.");
            }

            return data.map((role) => new Role(role));
        } catch (error) {
            console.error("Erreur lors de la récupération des rôles :", error);
            throw error;
        }
    }

    // Méthode pour récupérer un rôle par ID
    static async fetchById(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}role_utilisateur?id=${id}`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération du rôle.");
            }

            return new Role(data);
        } catch (error) {
            console.error("Erreur lors de la récupération du rôle :", error);
            throw error;
        }
    }

    // Méthode pour ajouter un rôle
    static async insert(role) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}role_utilisateur`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(role),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de l'ajout du rôle.");
            }

            return data.message;
        } catch (error) {
            console.error("Erreur lors de l'ajout du rôle :", error);
            throw error;
        }
    }

    // Méthode pour mettre à jour un rôle
    static async update(role) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}role_utilisateur/role.id=${role.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(role),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la mise à jour du rôle.");
            }

            return data.message;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du rôle :", error);
            throw error;
        }
    }

    // Méthode pour supprimer un rôle
    static async delete(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}role_utilisateur/${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la suppression du rôle.");
            }

            return data.message;
        } catch (error) {
            console.error("Erreur lors de la suppression du rôle :", error);
            throw error;
        }
    }
}

export default Role;

import CONFIG from "../config/config";

class Utilisateur {
    constructor({
                    id,
                    login,
                    nom,
                    prenom,
                    role,
                    email,
                    mdp,
                    date_limite_conservation,
                }) {
        this.id = id;
        this.login = login;
        this.nom = nom;
        this.prenom = prenom;
        this.role = role;
        this.email = email;
        this.mdp = mdp;
        this.date_limite_conservation = date_limite_conservation;
    }

    // Méthode statique pour récupérer tous les utilisateurs
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}utilisateur`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des utilisateurs.");
            }

            return data.map((utilisateur) => new Utilisateur(utilisateur));
        } catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
            throw error;
        }
    }

    // Méthode statique pour récupérer un utilisateur par son id
    static async fetchById(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}utilisateur?id=${id}`);
            const data = await response.json();

            if (!response.ok || !data)
                throw new Error(data.message || "Erreur lors de la récupération de l'utilisateur.");

            return data.map((utilisateur) => new Utilisateur(utilisateur));
        } catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
            throw error;
        }
    }

    // Méthode pour se connecter (utilise le AuthContext)
    static async login(login, password, authLogin) {
        try {
            // Appelle la fonction login du AuthContext
            const result = await authLogin(login, password);

            if (!result.success) {
                throw new Error(result.message || "Erreur lors de la connexion");
            }

            // Si réussi, retourne un nouvel objet Utilisateur
            const utilisateur = result.utilisateur;
            return new Utilisateur(
                utilisateur.id,
                utilisateur.login,
                utilisateur.nom,
                utilisateur.prenom,
                utilisateur.role,
                utilisateur.email
            );
        } catch (error) {
            console.error("Erreur lors de la connexion :", error);
            throw error;
        }
    }

    // Méthode pour créer un nouvel utilisateur
    static async insert(utilisateur) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}utilisateur`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(utilisateur),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de l'ajout de l'utilisateur");
            }

            return data.message; // Message de succès
        } catch (error) {
            console.error("Erreur lors de l'ajout de l'utilisateur :", error);
            throw error;
        }
    }

    // Méthode pour mettre à jour un utilisateur
    static async update(utilisateur) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}utilisateur`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(utilisateur),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la mise à jour de l'utilisateur");
            }

            return data.message; // Message de succès
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
            throw error;
        }
    }

    // Méthode pour supprimer un utilisateur
    static async delete(login) {
        try {
            const response = await fetch("http://82.165.56.139/Mona/user.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    action: "delete",
                    login,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la suppression de l'utilisateur");
            }

            return data.message; // Message de succès
        } catch (error) {
            console.error("Erreur lors de la suppression de l'utilisateur :", error);
            throw error;
        }
    }

    // Méthode pour se déconnecter
    static logout() {
        sessionStorage.removeItem("user");
    }
}

export default Utilisateur;

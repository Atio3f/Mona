class Utilisateur {
    constructor(id, login, nom, prenom, role, email) {
        this.id = id;
        this.login = login;
        this.nom = nom;
        this.prenom = prenom;
        this.role = role;
        this.email = email;
    }

    // Méthode statique pour récupérer l'utilisateur actuel depuis la session
    static getCurrentUtilisateur() {
        const storedUtilisateur = sessionStorage.getItem("user");
        if (storedUtilisateur) {
            const utilisateur = JSON.parse(storedUtilisateur);
            return new Utilisateur(
                utilisateur.id,
                utilisateur.login,
                utilisateur.nom,
                utilisateur.prenom,
                utilisateur.role,
                utilisateur.email
            );
        }
        return null;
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
            const response = await fetch("http://82.165.56.139/Mona/user.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    action: "insert",
                    ...utilisateur,
                }),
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
            const response = await fetch("http://82.165.56.139/Mona/user.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    action: "update",
                    ...utilisateur,
                }),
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

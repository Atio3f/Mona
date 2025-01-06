class User {
    constructor(id, login, name, role, email) {
        this.id = id;
        this.login = login;
        this.name = name;
        this.role = role;
        this.email = email;
    }

    // Méthode statique pour récupérer l'utilisateur actuel depuis la session
    static getCurrentUser() {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            const user = JSON.parse(storedUser);
            return new User(user.id, user.login, user.name, user.role, user.email);
        }
        return null;
    }

    // Méthode pour se connecter
    static async login(login, password) {
        try {
            const response = await fetch("http://82.165.56.139/Mona/loginUser.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    login,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la connexion");
            }

            // Enregistrer l'utilisateur dans la session
            sessionStorage.setItem("user", JSON.stringify(data.user));
            return new User(
                data.user.id,
                data.user.login,
                data.user.name,
                data.user.role,
                data.user.email
            );
        } catch (error) {
            console.error("Erreur lors de la connexion :", error);
            throw error;
        }
    }

    // Méthode pour se déconnecter
    static logout() {
        sessionStorage.removeItem("user");
    }
}

export default User;

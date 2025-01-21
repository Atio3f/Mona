import CONFIG from "../config/config";

class Panier {
    constructor({
                    id,
                    id_evenement,
                    id_monument,
                    id_utilisateur,
                    paye
                }) {
        this.id           = id;
        this.id_evenement = id_evenement;
        this.id_monument  = id_monument;
        this.id_utilisateur = id_utilisateur;
        this.paye = paye;
    }

    // Méthode pour récupérer tous les monuments
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments.");
            }

            return data.map((panier) => new Panier(panier));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments :", error);
            throw error;
        }
    }

    // Méthode pour récupérer le nom d'un monument par son ID
    static async fetchByUserId(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier?id_utilisateur=${id}`);
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();

            if (!response.ok || !data)
                throw new Error(data.message || "Erreur lors de la récupération de l'adresse du monument.");

            return data.map((panier) => new Panier(panier)); // Retourne l'adresse de chaque monuments
        } catch (error) {
            console.error("Erreur lors de la récupération de l'adresse du monument :", error);
            throw error;
        }
    }

    static async insertPanier(panierData) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier`, {
                method: "POST",  // HTTP method for adding items to the cart
                headers: {
                    "Content-Type": "application/json",  // Specify the content type
                },
                body: JSON.stringify(panierData),  // Send the panierData as the request body
            });
        
            // Parse the response
            const data = await response.json();
        
            // Check if the response is OK and contains success flag
            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de l'ajout dans le panier");
            }
        
            return data.message;  // Return the success message if everything is fine
        } catch (error) {
            console.error("Erreur lors de l'insertion dans le panier :", error);
            throw error;  // Re-throw the error after logging it
        }
        
    }
    
    
}

export default Panier;

import CONFIG from "../config/config";

class Panier {
    constructor({
                    id,
                    id_evenement,
                    id_monument,
                    id_utilisateur,
                    nb_tickets,
                    paye
                }) {
        this.id             = id;
        this.id_evenement   = id_evenement;
        this.id_monument    = id_monument;
        this.id_utilisateur = id_utilisateur;
        this.nb_tickets     = nb_tickets;
        this.paye           = paye;
    }

    /**
     * Méthode permettant de récupérer tous les éléments du panier de tout le monde
     * @returns un array de tous les éléments des paniers de tous les utilisateurs
     */
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des paniers.");
            }

            return data.map((panier) => new Panier(panier));
        } catch (error) {
            console.error("Erreur lors de la récupération des paniers :", error);
            throw error;
        }
    }

    /**
     * Méthode pour récupérer depuis la BDD les éléments du panier pas encore payés d'un utilisateur grâce à son id
     * @param {*} id id du visiteur dont l'on veut voir le panier
     * @returns un array contenant les éléments du panier non payés d'un utilisateur 
     */
    static async fetchByUserId(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier?id_utilisateur=${id}&paye=false`);
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();

            if (!response.ok || !data)
                throw new Error(data.message || "Erreur lors de la récupération du panier.");

            return data.map((panier) => new Panier(panier)); // Retourne tous les éléments non payés du panier
        } catch (error) {
            console.error("Erreur lors de la récupération du panier :", error);
            throw error;
        }
    }

    /**
     * Méthode pour récupérer depuis la BDD les éléments du panier encore payés d'un utilisateur grâce à son id
     * @param {*} id id du visiteur dont l'on veut voir le panier
     * @returns un array contenant les éléments du panier déjà payés d'un utilisateur 
     */
    static async fetchByUserIdPaye (id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier?id_utilisateur=${id}&paye=true`);
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();
    
            if (!response.ok || !data)
                throw new Error(data.message || "Erreur lors de la récupération du panier.");
    
            return data.map((panier) => new Panier(panier)); // Retourne tous les éléments du panier payés
        } catch (error) {
            console.error("Erreur lors de la récupération du panier :", error);
            throw error;
        }
    }


    /**
     * Méthode permettant d'insérer un nouvel achat au panier à partir de données
     * @param {*} panierData donnés sur le nouvel achat à ajouter au panier. Contient également l'id de l'utilisateur, du monument et de l'évènement
     * @returns si la requête à fonctionner ou non à insérer l'élément dans la BDD
     */
    static async insertPanier(panierData) {
        try {
            console.log("Début de la requête pour insérer dans le panier.");
        
            // Construction du corps de la requête
            const requestBody = {
                id_evenement: panierData.id_evenement,
                id_monument: panierData.id_monument,
                id_utilisateur: panierData.id_utilisateur,
                nb_tickets: panierData.nb_tickets,
                paye: panierData.paye,
            };
        
            console.log("Objet requestBody construit :", requestBody);
        
            // Log des propriétés individuelles pour plus de clarté
            console.log("Détails individuels :");
            console.log("id_evenement :", panierData.id_evenement);
            console.log("id_monument :", panierData.id_monument);
            console.log("id_utilisateur :", panierData.id_utilisateur);
            console.log("nb_tickets :", panierData.nb_tickets);
        
            // Envoi de la requête
            const response = await fetch(`${CONFIG.BASE_URL}panier`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });
        
            console.log("Réponse brute reçue :", response);
        
            // Vérifier si la réponse peut être convertie en JSON
            const data = await response.json();
            console.log("Données JSON extraites :", data);
        
            // Vérifier le statut de la réponse
            if (!response.ok) {
                console.error("Erreur signalée par l'API :", data.message || "Statut non OK");
                throw new Error(data.message || "Erreur lors de l'ajout dans le panier");
            }
        
            console.log("Ajout au panier réussi :", data.message);
            return data.message; // Message de succès
        } catch (error) {
            console.error("Erreur capturée :", error);
            throw error; // Relancer l'erreur pour une gestion en amont
        }
    }

    /**
     * Méthode permettant de supprimer un élément du panier
     * @param {*} cartId id de l'élément du panier à supprimer
     * @returns si la suppression de la donnée dans la BDD à fonctionner
     */
    static async deleteByCartId(cartId) {
        try {
            console.log("Début de la requête pour supprimer un élément du panier.");
            
            // Log de l'identifiant fourni
            console.log("ID du panier à supprimer :", cartId);
    
            // Envoi de la requête DELETE à l'API
            const response = await fetch(`${CONFIG.BASE_URL}panier`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({id: cartId})
            });
    
            console.log("Réponse brute reçue :", response);
    
            // Vérifier si la réponse peut être convertie en JSON
            const data = await response.json();
            console.log("Données JSON extraites :", data);
    
            // Vérifier le statut de la réponse
            if (!response.ok || !data) {
                console.error("Erreur signalée par l'API :", data.message || "Statut non OK");
                throw new Error(data.message || "Erreur lors de la suppression de l'élément du panier");
            }
    
            console.log("Suppression réussie :", data.message);
            return data.message; // Message de succès
        } catch (error) {
            console.error("Erreur capturée :", error);
            throw error; // Relancer l'erreur pour une gestion en amont
        }
    }

    /**
     * Méthode pour valider les éléments du panier d'un utilisateur qui n'ont pas encore été payés grâce à son id
     * @param {*} userId id de l'utilisateur dont on cherche à valider le panier
     * @returns si la validation du panier a été réussie sur la BDD
     */
    static async handleCheckout(userId) {
        try {
            console.log("Début du processus de validation du panier.");
            console.log("ID de l'utilisateur :", userId);
    
            // Vérification si l'ID utilisateur est valide
            if (!userId) {
                console.error("L'ID utilisateur est manquant ou invalide.");
                throw new Error("L'ID utilisateur est requis pour valider le panier.");
            }
    
            console.log("Envoi de la requête PUT à l'API...");
            const response = await fetch(`${CONFIG.BASE_URL}paye_panier`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id_utilisateur: userId // Filtrer par utilisateur
                }),
            });
    
            console.log("Réponse brute reçue :", response);
    
            // Vérification si la réponse peut être convertie en JSON
            let data;
            try {
                data = await response.json();
                console.log("Données JSON extraites :", data);
            } catch (jsonError) {
                console.error("Erreur lors de la conversion de la réponse en JSON :", jsonError);
                throw new Error("La réponse de l'API n'est pas un JSON valide.");
            }
    
            // Vérification du statut de la réponse
            if (!response.ok) {
                console.error("Erreur signalée par l'API :", data.error || "Statut non OK");
                throw new Error(data.error || "Erreur lors de la validation du panier.");
            }
    
            console.log("Validation réussie pour l'utilisateur ID :", userId);
            console.log("Message de succès retourné par l'API :", data.message);
            return data.message; // Retourner un message de succès
        } catch (error) {
            console.error("Erreur capturée lors de la validation du panier :", error);
            throw error; // Relancer l'erreur pour une gestion en amont
        }
    }

    /**
     * Méthode pour récupérer le panier d'un utilisateur que ce soit les éléments payés ou non payés
     * @param {*} id id de l'utilisateur dont on cherche le panier
     * @returns le panier d'un utilisateur, les éléments payés ou non
     */
    static async fetchByCartId(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}panier?id=${id}`);
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();

            if (!response.ok || !data)
                throw new Error(data.message || "Erreur lors de la récupération du panier.");

            return data.map((panier) => new Panier(panier)); // Retourne les éléments du panier d'un utilisateur
        } catch (error) {
            console.error("Erreur lors de la récupération du panier :", error);
            throw error;
        }
    }

    /**
     * Méthode pour modifier un panier à partir de son id
     * @param {*} cart contenu du panier dont son id
     * @returns si la modification du panier a été réussie ou non
     */
    static async update(cart) {
        try {
            const panierArray = await this.fetchByCartId(cart.id);
            console.log("Fetched Panier:", panierArray);

            if (!Array.isArray(panierArray) || panierArray.length === 0) {
                throw new Error("Panier not found");
            }

            const panier = panierArray[0];
            console.log("tickets : " + cart.nb_tickets);
            const requestBody = {
                id: panier.id,
                id_evenement: panier.id_evenement,
                id_monument: panier.id_monument,
                id_utilisateur: panier.id_utilisateur,
                nb_tickets: cart.nb_tickets,
                paye: cart.paye ? 1 : 0, // Ensure paye is a boolean
            };

            console.log("Request Payload:", JSON.stringify(requestBody, null, 2));
            console.log("tickets : " + cart.nb_tickets);
            const response = await fetch(`${CONFIG.BASE_URL}panier`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody)
            });

            console.log("API Response:", response);
            let data;
            try {
                data = await response.json();
            } catch (jsonError) {
                console.error("Failed to parse JSON response:", jsonError);
                throw new Error("Invalid JSON response from the API");
            }

            if (!response.ok) {
                console.error("API error:", data.message || response.statusText);
                throw new Error(data.message || `HTTP Error: ${response.status}`);
            }

            return data.message;
        } catch (error) {
            console.error("Caught error:", error);
            throw new Error(`Error updating cart: ${error.message}`);
        }
    }
    
}

export default Panier;

import CONFIG from "../config/config";

class MonumentDisponibilite {
    constructor({
                    id,
                    monument_id,
                    date_debut,
                    date_fin
                }) {
        this.id = id;
        this.monument_id = monument_id;
        this.date_debut = date_debut;
        this.date_fin = date_fin;
    }

    // Méthode pour récupérer toutes les disponibilités
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_disponibilites`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des disponibilités.");
            }

            return data.map((disponibilite) => new MonumentDisponibilite(disponibilite));
        } catch (error) {
            console.error("Erreur lors de la récupération des disponibilités :", error);
            throw error;
        }
    }

    // Méthode pour récupérer les disponibilités liées à un monument
    static async fetchByMonumentId(monumentId) {
        try {
            console.log("Fonction fetchByMonumentId déclenchée avec monumentId =", monumentId);

            const response = await fetch(`${CONFIG.BASE_URL}monument_disponibilites?id=${monumentId}`);

            if (!response.ok) {
                // Si la réponse HTTP n'est pas OK, on génère une erreur explicite
                throw new Error(`Erreur HTTP : ${response.status}`);
            }

            const data = await response.json();
            console.log("Données reçues :", data);

            if (!data || typeof data !== "object") {
                // Si `data` est null ou n'est pas un objet, on lève une erreur explicite
                throw new Error("L'API a renvoyé une réponse vide ou un format inattendu.");
            }

            // Si la réponse est un objet unique, l'encapsuler dans un tableau
            const disponibilites = [data];

            // Retourner les disponibilités sous forme d'instances de la classe MonumentDisponibilite
            return disponibilites.map((dispo) => new MonumentDisponibilite(dispo));
        } catch (error) {
            console.error("Erreur lors de la récupération des disponibilités pour le monument :", error);
            throw error;
        }
    }



    // Méthode pour ajouter une nouvelle disponibilité
    static async addDisponibilite(disponibiliteData) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_disponibilites`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(disponibiliteData)
            });

            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de l'ajout de la disponibilité.");
            }

            return new MonumentDisponibilite(data);
        } catch (error) {
            console.error("Erreur lors de l'ajout de la disponibilité :", error);
            throw error;
        }
    }

    // Méthode pour supprimer une disponibilité
    static async deleteById(disponibiliteId) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_disponibilites/${disponibiliteId}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Erreur lors de la suppression de la disponibilité.");
            }

            return true;
        } catch (error) {
            console.error("Erreur lors de la suppression de la disponibilité :", error);
            throw error;
        }
    }
}

export default MonumentDisponibilite;

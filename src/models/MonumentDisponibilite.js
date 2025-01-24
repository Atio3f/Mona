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

    /**
     * Méthode pour récupérer toutes les disponibilités des monuments enregistrés
     * @returns tous les horaires des monuments
     */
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

    
    /**
     * Méthode pour récupérer les disponibilités liées à un monument grâce à son id
     * @param {*} monumentId id du monument dont on cherche les disponibilités
     * @returns les disponibilités du monument cherché sous forme d'array
     */
    static async fetchByMonumentId(monumentId) {
        try {
            console.log("Fonction fetchByMonumentId déclenchée avec monumentId =", monumentId);

            // Appel de l'API pour récupérer les disponibilités
            const response = await fetch(`${CONFIG.BASE_URL}monument_disponibilites?id=${monumentId}`);

            if (!response.ok) {
                // Gérer une éventuelle erreur HTTP
                throw new Error(`Erreur HTTP : ${response.status}`);
            }

            // Conversion de la réponse en JSON
            const data = await response.json();
            console.log("Données reçues :", data);

            // Vérifier si les données reçues sont valides
            if (!data || !Array.isArray(data)) {
                throw new Error("L'API a renvoyé une réponse vide ou un format inattendu. Un tableau JSON est attendu.");
            }

            // Parcourir les données pour construire des objets MonumentDisponibilite
            const disponibilites = data.map((item) => new MonumentDisponibilite(item));

            console.log("Disponibilités construites :", disponibilites);

            // Retourner le tableau d'objets MonumentDisponibilite
            return disponibilites;
        } catch (error) {
            console.error("Erreur lors de la récupération des disponibilités pour le monument :", error);
            throw error;
        }
    }



    
    /**
     * Méthode pour ajouter une nouvelle disponibilité
     * @param {*} disponibiliteData les données pour créer un nouveau créneau pour un monument
     * @returns la disponibilité en question
     */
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

    /**
     * Méthode pour supprimer une disponibilité à partir de son id
     * @param {*} disponibiliteId id de l'horaire qu'on cherche à supprimer
     * @returns vrai dans tous les cas
     */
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

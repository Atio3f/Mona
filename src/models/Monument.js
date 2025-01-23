import CONFIG from "../config/config";

class Monument {
    constructor({
                    id,
                    nom,
                    commune,
                    latitude,
                    longitude,
                    protection_status,
                    protection_date,
                    type,
                    image_url,
                    horaires,
                    adresse,
                    note,
                    historical_description,
                    cultural_restrictions,
                    construction_year,
                    associated_manager
                }) {
        this.id = id;
        this.name = nom;
        this.commune = commune;
        this.latitude = latitude;
        this.longitude = longitude;
        this.protection_status = protection_status;
        this.protection_date = protection_date;
        this.type = type;
        this.image_url = image_url;
        this.horaires = horaires;
        this.adresse = adresse;
        this.note = note;
        this.historical_description = historical_description;
        this.cultural_restrictions = cultural_restrictions;
        this.construction_year = construction_year;
        this.associated_manager = associated_manager;
    }

   
    /**
     * Méthode pour récupérer tous les monuments sans filtre depuis la BDD
     * @returns un array contenant tous les monuments de la BDD
     */
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}historic_monuments`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments.");
            }

            return data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments :", error);
            throw error;
        }
    }

    
    /**
     * Méthode pour récupérer l'adresse d'un monument par son ID depuis la BDD
     * @param {*} id id du monument recherché
     * @returns l'adresse du monument recherché
     */
    static async fetchAdresseById(id) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}historic_monuments?id=${id}`);
            const contentType = response.headers.get("content-type");

            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();
            console.log(data);

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération de l'adresse du monument.");
            }

            return data.map((monument) => monument.adresse); // Retourne l'adresse de chaque monuments
        } catch (error) {
            console.error("Erreur lors de la récupération de l'adresse du monument :", error);
            throw error;
        }
    }



    /**
     * Méthode pour récupérer les monuments d'un utilisateur spécifique(propriétaire de monument) à partir de son id
     * @param {*} userId id de l'utilisateur dont l'on veut les monuments associés
     * @returns un array contenant les monuments dont l'utilisateur avec l'id en paramètre est le propriétaire
     */
    static async fetchHistMonumentByUserId(userId) {
        try {
            const monument_details = await fetch(`${CONFIG.BASE_URL}monuments_details?utilisateur_id=${userId}`);
            const monument_id = await fetch(`${CONFIG.BASE_URL}monuments_details?monument_id=${userId}`);
            const monument = await fetch(`${CONFIG.BASE_URL}historic_monuments?id=${monument_id}`);

            const contentType = monument_details.headers.get("content-type");

            if (!contentType || !contentType.includes("application/json")) {
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            }

            const data_monument_details = await monument_details.json();
            const data_monument = await monument.json();
            const data = data_monument_details.concat(data_monument);

            if (!monument_details.ok || !monument_id.ok || !monument.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments liés à l'utilisateur.");
            }

            return data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments par utilisateur :", error);
            throw error;
        }
    }

    /**
     * Méthode pour récupérer la table monuments_details pour un monument spécifique depuis la BDD
     * La table monuments_details contient les données entrées par les propriétaires de monuments
     * @param {*} monumentId id du monument recherché
     * @returns ou renvoie une erreur si il n'est pas dans la table monuments_details
     */
    static async fetchDetailsByMonumentId(monumentId) {
        try {
            console.log("Envoi de la requête pour récupérer les détails du monument...");
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details?monument_id=${monumentId}`);
            
            console.log("Réponse reçue, statut : ", response.status);
            
            const data = await response.json();
            console.log("Données récupérées : ", data);
        
            if (!response.ok || !data) {
                console.error("Problème avec la réponse :", data);
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
            }
        
            console.log("Détails du monument récupérés avec succès !");
            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des détails du monument :", error);
            throw error;
        }
        
    }
    /**
     * Méthode permettant de récupérer les informations d'un monument à partir de son id
     * @param {*} monumentId id du monument recherché
     * @returns le monument correspondant à l'id
     */
    static async fetchHistByMonumentId(monumentId) {
        try {
            
            
            const response = await fetch(`${CONFIG.BASE_URL}historic_monuments?id=${monumentId}`);
            
            
            const data = await response.json();
            
            
            if (!response.ok || !data) {
                console.error("Problème avec la réponse :", data);
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
            }
            
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error("Aucun monument trouvé pour l'ID spécifié.");
            }
            
            const monument = data[0]; // Extract the first item from the array.
            
            if (!monument || !monument.nom || !monument.photo_url) {
                throw new Error("Données inattendues reçues du serveur.");
            }
            
            
            
            return {
                id: monument.id,
                name: monument.nom,
                photoUrl: monument.photo_url,
                // Add other fields as needed.
            };
        } catch (error) {
            console.error("Erreur lors de la récupération des infos du monument :", error);
            throw new Error("Impossible de récupérer les informations du monument. Veuillez réessayer plus tard.");
        }
    }
    

    // Méthode pour récupérer les monuments disponibles pour leur utilisation par un prestaire pour un évènement prévu un certain jour et avec des contraintes spécifiques
    /**
     * Méthode pour récupérer les monuments correspondant aux critères du prestataire d'évènement lorsqu'il crée un nouvel évènement
     * @param {*} departement département dans lequel le prestaire d'évènements cherche un monument
     * @param {*} places nombre de places au minimum recherché
     * @param {*} date_debut date de commencement de l'évènement
     * @param {*} heure_debut heure de démarrage de l'évènement
     * @param {*} exterieur besoin ou non d'un espace extérieur pour l'évènement
     * @returns un array de tous les monuments correspondants aux recherches et ayant été inscrits par un propriétaire de monuments
     */
    static async fetchReco(departement, places, date_debut, heure_debut, exterieur) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}historic_monuments?departement=${departement}`, {
                method: "GET"
            });;
            const data = await response.json();

            if (!response.ok || !data) {
                
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
                
            }
            
            // Extraire les IDs des monuments trouvés

            // Récupération des détails des monuments avec la capacité maximale requise
            const response2 = await fetch(`${CONFIG.BASE_URL}monuments_details?capacite_maximale=${places}`, {
                method: "GET"
            });

            if (!response2.ok) {
                throw new Error("Erreur lors de la récupération des détails des monuments.");
            }

            const data2 = await response2.json();
            if (!data2.length) {
                //throw new Error("Aucun détail de monument correspondant trouvé.");
                return [];
            }
            
            //Données conservées lors de la fusion des 2 tables
            const monumentDetailsMap = new Map(
                data2.map(detail => [detail.monument_id, detail.capacite_maximale])
            );
    
            // Fusion des données : ajout de capacite_maximale à chaque monument et conservation uniquement des monuments présents dans monuments_details (ce qui veut dire qu'ils sont inscrits par un propriétaire).
            const mergedData = data.filter(monument => monumentDetailsMap.has(monument.id))
            .map(monument => ({
                ...monument, 
                capacite_maximale: monumentDetailsMap.get(monument.id) || places // Ajout de la capacité maximale 
            }));

            //console.log(mergedData.map((monument) => new Monument(monument)));
            return mergedData.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des détails du monument :", error);
            throw error;
        }
    }

    /**
     * Méthode permettant de rechercher les monuments correspondant au name rentré en paramètre
     * @param {*} name nom recherché parmi les monuments
     * @returns un array des monuments correspondants à la recherche
     */
    static async fetchByName(name) {
        try {
            //console.log(encodeURIComponent(name));
            const response = await fetch(`${CONFIG.BASE_URL}historic_monuments?nom=${encodeURIComponent(name)}`);
            const contentType = response.headers.get("content-type");

            if (!contentType || !contentType.includes("application/json"))
                throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
            const data = await response.json();
            console.log(data);

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments par nom.");
            }

            return data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments par nom :", error);
            throw error;
        }
    }

}

export default Monument;

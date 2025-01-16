import MonumentDisponibilite from "./MonumentDisponibilite";
import CONFIG from "../config/config";

class Evenement {
    constructor(id, title, date, startTime, endTime, id_monument, description, responsible_user_id, stateId, attributsBonus) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
        this.id_monument = id_monument;
        this.description = description;
        this.responsible_user_id = responsible_user_id;
        this.stateId = stateId;
        this.attributsBonus = attributsBonus;   //Liste de tous les attributs bonus négociés entre le prestataire et le proprio
    }

    //Retire pas les données si la BDD marche un jour sur 2 et que tu me demandes de faire des données fictives
    static falseData(){
        const event1 = new Evenement(14, "Balade", "2025-05-05", "20:00:00", "22:00:00", 3, "Petite balade", 14, 1, []);
        const event2 = new Evenement(15, "Balade en Foret", "2025-01-01", "15:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event3 = new Evenement(16, "Balade en Foret", "2025-01-01", "13:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event4 = new Evenement(17, "Balade en Foret", "2025-01-01", "15:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event5 = new Evenement(18, "Balade de forain", "2025-02-02", "16:00:00", "20:00:00", 1, "Petite balade à Verdun", 14, 1, []);
        return [event1, event2, event3 , event4 , event5];
    }

    // Récupérer tous les événements
    static async fetchAll() {
        //return this.falseData();
        
        /*try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backPSQL/api.php/evenements");
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }
            console.log(data);
            return data.map(
                (event) =>
                    new Evenement(
                        event.id,
                        event.title,
                        event.date,
                        event.start_time,
                        event.end_time,
                        event.id_monument,
                        event.description,
                        event.responsible_user_id,
                        event.stateId,
                        event.attributsBonus
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }*/
    }

    // Récupérer les événements par utilisateur
    static async fetchByUserId(userId) {
        return this.falseData().filter((event) => true);
        /*
        try {
            const url = `http://82.165.56.139/MonaApi/data/backJP/api.php/evenements?responsible_user_id=${userId}`;
            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements par utilisateur");
            }

            return data.map(
                (event) =>
                    new Evenement(
                        event.id,
                        event.title,
                        event.date,
                        event.start_time,
                        event.end_time,
                        event.id_monument,
                        event.description,
                        event.responsible_user_id,
                        event.stateId,
                        event.attributsBonus
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements par utilisateur :", error);
            throw error;
        }*/
    }

    async addEvent(){
        
        /*try {
            const url = `http://82.165.56.139/MonaApi/data/backJP/api.php/evenements?responsible_user_id=${userId}`;
            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements par utilisateur");
            }

            return data.map(
                (event) =>
                    new Evenement(
                        event.id,
                        event.title,
                        event.date,
                        event.start_time,
                        event.end_time,
                        event.id_monument,
                        event.description,
                        event.responsible_user_id,
                        event.stateId,
                        event.attributsBonus
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements par utilisateur :", error);
            throw error;
        }*/
       const dateAjout = new Date()//pour envoyer la date d'ajout
            try {
                const response = await fetch(`${CONFIG.BASE_URL}evenements`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        "titre": this.title,
                        "date": this.date,
                        "heureDebut": this.heureDebut,
                        "heureFin": this.heureFin,
                        "lieu": this.lieu,
                        "description": this.description,
                        "responsable": this.responsible_user_id,
                        "etat": this.stateId,
                        "date_ajout" : dateAjout
                    } 
                    )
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
}

export default Evenement;

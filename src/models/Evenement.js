import Monument from "./Monument";

class Evenement {
    constructor(
        id,
        title,
        date,
        startTime,
        endTime,
        id_monument,
        description,
        responsible_user_id,
        stateId
    ) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
        this.id_monument = id_monument;
        this.description = description;
        this.responsible_user_id = responsible_user_id; // Attribut pour l'utilisateur responsable
        this.stateId = stateId;
    }

    static falseData(){
        const event1 = new Evenement(14, "Balade", "2025-05-05", "20:00:00", "22:00:00", 3, "Petite balade", "14", 1);
        const event2 = new Evenement(14, "Balade en Foret", "2025-01-01", "15:00:00", "20:00:00", 1, "Petite balade à Versailles", "14", 1);
        return [event1, event2];
    }

    /**
     * Méthode statique pour récupérer tous les événements depuis une API
     * @returns {Promise<Evenement[]>} - Une promesse résolue avec un tableau d'instances d'Evenement
     */
    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backend/getEvenements.php");
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }

            // Convertir les données reçues en instances d'Evenement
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
                        event.responsible_user_id, // Champ utilisateur responsable
                        event.stateId
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error; // Rejeter l'erreur pour la gérer ailleurs
        }
    }

    /**
     * Méthode pour récupérer les événements dans une période donnée
     * @param {string} startDate - Date de début (format ISO)
     * @param {string} endDate - Date de fin (format ISO)
     * @returns {Promise<Evenement[]>} - Une promesse résolue avec un tableau d'événements
     */
    static async fetchByDateRange(startDate, endDate) {
        const allEvenements = await Evenement.fetchAll();

        // Filtrer les événements par plage de dates
        return allEvenements.filter((evenement) => {
            const eventDate = new Date(evenement.date);
            return eventDate >= new Date(startDate) && eventDate <= new Date(endDate);
        });
    }

    /**
     * Méthode pour récupérer les événements pour un utilisateur responsable donné
     * @param {number} userId - ID de l'utilisateur responsable
     * @returns {Array} - contient tous les évènements liés à l'utilisateur
     */
    static async fetchByResponsibleUser(userId) {
        const response = await fetch("http://82.165.56.139/MonaApi/data/backend/getEvenements.php");
        
        let data = await response.json();
        console.log(data.data);  
        data = data.data;
        // Filtre des évènements obtenues pour ne prendre que ceux qui sont liés à l'utilisateur
        //data = data.filter((evenement) => evenement.responsible_user_id === userId);
        return data.map(
            (event, index) => 
                new Evenement(
                    event.id,
                    event.title,
                    event.date,
                    event.start_time,
                    event.end_time,
                    event.id_monument,
                    event.description,
                    event.responsible_user_id, // Champ utilisateur responsable
                    event.stateId
                )
            
        ); 
        // Filtrer les événements par utilisateur responsable
       
       
    }
}

export default Evenement;

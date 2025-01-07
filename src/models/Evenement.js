class Evenement {
    constructor(
        id,
        title,
        date,
        startTime,
        endTime,
        location,
        description,
        responsible_user_id
    ) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
        this.location = location;
        this.description = description;
        this.responsible_user_id = responsible_user_id; // Attribut pour l'utilisateur responsable
    }

    /**
     * Méthode statique pour récupérer tous les événements depuis une API
     * @returns {Promise<Evenement[]>} - Une promesse résolue avec un tableau d'instances d'Evenement
     */
    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/Mona/getEvents.php");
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
                        event.location,
                        event.description,
                        event.responsible_user_id // Champ utilisateur responsable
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
     * @returns {Promise<Evenement[]>} - Une promesse résolue avec un tableau d'événements
     */
    static async fetchByResponsibleUser(userId) {
        const allEvenements = await Evenement.fetchAll();

        // Filtrer les événements par utilisateur responsable
        return allEvenements.filter((evenement) => evenement.responsible_user_id === userId);
    }
}

export default Evenement;

class Event {
    constructor(
        id,
        title,
        date,
        startTime,
        endTime,
        location,
        description,
        responsibleUserId
    ) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
        this.location = location;
        this.description = description;
        this.responsibleUserId = responsibleUserId; // Ajout de l'attribut responsible_user_id
    }

    // Méthode statique pour récupérer tous les événements
    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/Mona/getEvents.php");
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }

            // Convertir les données en instances d'Event
            return data.map(
                (event) =>
                    new Event(
                        event.id,
                        event.title,
                        event.date,
                        event.start_time,
                        event.end_time,
                        event.location,
                        event.description,
                        event.responsible_user_id // Ajout du champ responsable
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }
    }

    // Méthode pour récupérer les événements pour une période donnée
    static async fetchByDateRange(startDate, endDate) {
        const allEvents = await Event.fetchAll();
        return allEvents.filter((event) => {
            const eventDate = new Date(event.date);
            return eventDate >= new Date(startDate) && eventDate <= new Date(endDate);
        });
    }

    // Méthode pour récupérer les événements par utilisateur responsable
    static async fetchByResponsibleUser(userId) {
        const allEvents = await Event.fetchAll();
        return allEvents.filter((event) => event.responsibleUserId === userId);
    }
}

export default Event;

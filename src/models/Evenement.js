class Evenement {
    constructor(id, title, date, startTime, endTime, id_monument, description, responsible_user_id, stateId) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.startTime = startTime;
        this.endTime = endTime;
        this.id_monument = id_monument;
        this.description = description;
        this.responsible_user_id = responsible_user_id;
        this.stateId = stateId;
    }

    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backend/getEvenements.php");
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }

            return data.data.map(
                (event) =>
                    new Evenement(
                        event.id,
                        event.title,
                        event.date, // Garder la date telle qu'elle est
                        event.start_time,
                        event.end_time,
                        event.id_monument,
                        event.description,
                        event.responsible_user_id,
                        event.stateId
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }
    }
}

export default Evenement;

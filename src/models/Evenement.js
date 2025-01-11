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

    // Récupérer tous les événements
    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backJP/api.php/monuments");
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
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
                        event.stateId
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }
    }

    // Récupérer les événements par utilisateur
    static async fetchByUserId(userId) {
        try {
            const url = `http://82.165.56.139/MonaApi/data/backJP/api.php/monuments?responsible_user_id=${userId}`;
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
                        event.stateId
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements par utilisateur :", error);
            throw error;
        }
    }
}

export default Evenement;

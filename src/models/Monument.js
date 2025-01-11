class Monument {
    constructor({
                    id,
                    name,
                    commune,
                    latitude,
                    longitude,
                    protection_status,
                    protection_date,
                    type,
                    image_url,
                    historical_description,
                    cultural_restrictions,
                    construction_year,
                    associated_manager
                }) {
        this.id = id;
        this.name = name;
        this.commune = commune;
        this.latitude = latitude;
        this.longitude = longitude;
        this.protection_status = protection_status;
        this.protection_date = protection_date;
        this.type = type;
        this.image_url = image_url;
        this.historical_description = historical_description;
        this.cultural_restrictions = cultural_restrictions;
        this.construction_year = construction_year;
        this.associated_manager = associated_manager;
    }

    // Méthode pour récupérer tous les monuments
    static async fetchAll() {
        try {
            const response = await fetch(`http://82.165.56.139/MonaApi/data/backJP/api.php/monuments`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments.");
            }

            // Mapper les données de l'API vers des instances de la classe Monument
            return data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments :", error);
            throw error;
        }
    }

    // Méthode pour récupérer les monuments liés à un utilisateur
    static async fetchByUserId(userId) {
        try {
            const response = await fetch(`http://82.165.56.139/MonaApi/data/backJP/api.php/monuments?user_id=${userId}`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments liés à l'utilisateur.");
            }

            // Mapper les données de l'API vers des instances de la classe Monument
            return data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments par utilisateur :", error);
            throw error;
        }
    }

    // Méthode pour récupérer les détails d'un monument spécifique
    static async fetchDetailsByMonumentId(monumentId) {
        try {
            const response = await fetch(
                `http://82.165.56.139/MonaApi/data/backJP/api.php/monument_details?monument_id=${monumentId}`
            );
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
            }

            return data;
        } catch (error) {
            console.error("Erreur lors de la récupération des détails du monument :", error);
            throw error;
        }
    }
}

export default Monument;

class Monument {
    constructor({
                    id,
                    name,
                    address,
                    region,
                    departement,
                    commune,
                    latitude,
                    longitude,
                    protectionStatus,
                    protectionDate,
                    type,
                    imageUrl,
                    historicalDescription,
                    isAvailable,
                    eventsCount,
                    preferredEventTypes,
                    resources,
                    maintenanceSchedule,
                    capacityLimit,
                    visitorRules,
                    culturalRestrictions,
                    creationDate,
                    lastUpdated,
                    approvalStatus,
                    comments,
                    userRating,
                    constructionYear,
                    responsibleUserId
                }) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.region = region;
        this.departement = departement;
        this.commune = commune;
        this.latitude = latitude;
        this.longitude = longitude;
        this.protectionStatus = protectionStatus;
        this.protectionDate = protectionDate;
        this.type = type;
        this.imageUrl = imageUrl;
        this.historicalDescription = historicalDescription;
        this.isAvailable = isAvailable;
        this.eventsCount = eventsCount;
        this.preferredEventTypes = preferredEventTypes;
        this.resources = resources;
        this.maintenanceSchedule = maintenanceSchedule;
        this.capacityLimit = capacityLimit;
        this.visitorRules = visitorRules;
        this.culturalRestrictions = culturalRestrictions;
        this.creationDate = creationDate;
        this.lastUpdated = lastUpdated;
        this.approvalStatus = approvalStatus;
        this.comments = comments;
        this.userRating = userRating;
        this.constructionYear = constructionYear;
        this.responsibleUserId = responsibleUserId;
    }

    // Méthode statique pour récupérer tous les monuments
    static async fetchAll() {
        try {
            const response = await fetch("http://82.165.56.139/MonaApi/data/backend/getMonuments.php");
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments");
            }

            // Convertir les données en instances de Monument
            return data.data.map((monument) => new Monument(monument));
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments :", error);
            throw error;
        }
    }

    // Méthode statique pour récupérer un monument par ID
    static async fetchById(id) {
        try {
            const response = await fetch(`http://82.165.56.139/Mona/monument/getMonumentById.php?id=${id}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération du monument");
            }

            return new Monument(data.data);
        } catch (error) {
            console.error("Erreur lors de la récupération du monument :", error);
            throw error;
        }
    }

    // Méthode statique pour ajouter un nouveau monument
    static async create(monumentData) {
        try {
            const response = await fetch("http://82.165.56.139/Mona/monument/addMonument.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(monumentData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de l'ajout du monument");
            }

            return new Monument(data.data);
        } catch (error) {
            console.error("Erreur lors de l'ajout du monument :", error);
            throw error;
        }
    }

    // Méthode pour mettre à jour un monument existant
    async update() {
        try {
            // Envoyer une requête POST au script PHP
            const response = await fetch(`http://82.165.56.139/Mona/monument/updateMonument.php`, {
                method: "POST", // Utilisation de POST conformément au script PHP
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: this.id, // Identifiant du monument
                    name: this.name,
                    address: this.address,
                    type: this.type,
                    region: this.region,
                    departement: this.departement,
                    commune: this.commune,
                    latitude: this.latitude,
                    longitude: this.longitude,
                    protection_status: this.protection_status,
                    protection_date: this.protection_date,
                    image_url: this.image_url,
                    historical_description: this.historical_description,
                    is_available: this.is_available,
                    capacity_limit: this.capacity_limit,
                    visitor_rules: this.visitor_rules,
                    cultural_restrictions: this.cultural_restrictions,
                    last_updated: new Date().toISOString(), // Date actuelle pour la mise à jour
                }),
            });

            const data = await response.json();

            // Vérifier la réponse et renvoyer une erreur si nécessaire
            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la mise à jour du monument");
            }

            // Retourner une nouvelle instance du monument mis à jour
            return new Monument(data.updatedMonument);
        } catch (error) {
            console.error("Erreur lors de la mise à jour du monument :", error);
            throw error;
        }
    }


    // Méthode statique pour supprimer un monument par ID
    static async deleteById(id) {
        try {
            const response = await fetch(`http://82.165.56.139/Mona/monument/deleteMonument.php?id=${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la suppression du monument");
            }

            return data.success;
        } catch (error) {
            console.error("Erreur lors de la suppression du monument :", error);
            throw error;
        }
    }

    static async fetchByUserId(userId) {
        try {
            // Envoyer une requête GET au fichier PHP avec l'userId
            const response = await fetch(`http://82.165.56.139/Mona/monument/monuments_by_user.php?userId=${userId}`);
            const data = await response.json();
    
            // Vérifier si la réponse est réussie et contient des monuments
            if (!response.ok || !data.success) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments.");
            }
    
            // Transformer les résultats en instances de la classe Monument
            return data.data.map((monument) => {
                return new Monument({
                    id: monument.monument_id,
                    name: monument.monument_name,
                    commune: monument.commune,
                    latitude: monument.latitude,
                    longitude: monument.longitude,
                    protectionStatus: monument.protection_status,
                    protectionDate: monument.protection_date,
                    type: monument.type,
                    imageUrl: monument.image_url,
                    historicalDescription: monument.historical_description,
                    culturalRestrictions: monument.cultural_restrictions,
                    constructionYear: monument.construction_year,
                    associatedManager: monument.associated_manager,
                    isAvailable: monument.is_available,
                    eventsCount: monument.events_count,
                    preferredEventTypes: monument.preferred_event_types,
                    resources: monument.resources,
                    maintenanceSchedule: monument.maintenance_schedule,
                    capacityLimit: monument.capacity_limit,
                    visitorRules: monument.visitor_rules,
                    creationDate: monument.creation_date,
                    lastUpdated: monument.last_updated,
                    approvalStatus: monument.approval_status,
                    comments: monument.comments,
                    userRating: monument.user_rating,
                });
            });
        } catch (error) {
            console.error("Erreur lors de la récupération des monuments par utilisateur :", error);
            throw error;
        }
    }
    
}

export default Monument;

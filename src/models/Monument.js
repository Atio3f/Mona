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
    
    /* static falseData(){
         const monu1 = new Monument(1, "Chateau de Grenoble", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu2 = new Monument(2, "Chateau de Grenoble2", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1950, 1);
         const monu3 = new Monument(3, "Chateau de Grenoble3", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 2);
         const monu4 = new Monument(4, "Chateau de Grenoble4", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 5);
         const monu5 = new Monument(5, "Chateau de Grenoble5", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 8);
         const monu6 = new Monument(6, "Chateau de Grenoble6", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu7 = new Monument(7, "Chateau de Grenoble7", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu8 = new Monument(8, "Chateau de Grenoble8", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu9 = new Monument(9, "Chateau de Grenoble9", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu10 = new Monument(10, "Chateau de Grenoble", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu11 = new Monument(11, "Chateau de Grenoble2", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1950, 1);
         const monu12 = new Monument(12, "Chateau de Grenoble3", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 2);
         const monu13 = new Monument(13, "Chateau de Grenoble4", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 5);
         const monu14 = new Monument(14, "Chateau de Grenoble5", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 8);
         const monu15 = new Monument(15, "Chateau de Grenoble6", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu16 = new Monument(16, "Chateau de Grenoble7", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu17 = new Monument(17, "Chateau de Grenoble8", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu18 = new Monument(18, "Chateau de Grenoble9", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu19 = new Monument(19, "Chateau de Grenoble", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu20 = new Monument(20, "Chateau de Grenoble2", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1950, 1);
         const monu21 = new Monument(21, "Chateau de Grenoble3", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 2);
         const monu22 = new Monument(22, "Chateau de Grenoble4", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 5);
        const monu23 = new Monument(23, "Chateau de Grenoble5", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 8);
         const monu24 = new Monument(24, "Chateau de Grenoble6", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu25 = new Monument(25, "Chateau de Grenoble7", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu26 = new Monument(26, "Chateau de Grenoble8", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         const monu27 = new Monument(27, "Chateau de Grenoble9", "Fontaine", "85.0377", "-147.7387", "blabla", "blc", "Description historique", "Aucune restric", 1960, 10);
         return [monu1, monu2, monu3, monu4, monu5, monu6, monu7, monu8, monu9 ,monu10
              , monu11 , monu12, monu13, monu14, monu15 , monu16,monu17,monu18,monu19,monu20,
              monu21,monu22,monu23,monu24,monu25,monu26,monu27];
     }*/

    // Méthode pour récupérer tous les monuments
    static async fetchAll() {
        try {
            const response = await fetch(`http://82.165.56.139/MonaApi/data/backPSQL/api.php/monuments`);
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
        /*return this.falseData;*/
        /*return [];*/
    }

    // Méthode pour récupérer les monuments liés à un utilisateur
    static async fetchByUserId(userId) {
        console.log("Fonction fetchByUserId : "+userId);
        try {
            const response = await fetch(`http://82.165.56.139/MonaApi/data/tmp/api.php/monuments?user_id=${userId}`);

            // Vérifiez si la réponse est en JSON
            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error(
                    `La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`
                );
            }

            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des monuments liés à l'utilisateur.");
            }

            // Séparer les attributs des deux tables
            const result = data.map((entry) => {
                // Attributs de `historic_monuments`
                const monumentData = {
                    id: entry.monument_id,
                    nom: entry.nom,
                    reference: entry.reference,
                    type: entry.type,
                    region: entry.region,
                    departement: entry.departement,
                    commune: entry.commune,
                    adresse: entry.adresse,
                    latitude: entry.latitude,
                    longitude: entry.longitude,
                    statut_juridique: entry.statut_juridique,
                    auteur: entry.auteur,
                    datation: entry.datation,
                    siecle: entry.siecle,
                    histoire: entry.histoire,
                    photo_url: entry.photo_url,
                    dernieremaj: entry.dernieremaj,
                    dateajout: entry.dateajout,
                    description: entry.description,
                    etablissement_affectataire: entry.etablissement_affectataire,
                    copyright: entry.copyright,
                };

                // Attributs de `monuments_details`
                const detailsData = {
                    id: entry["md.id"], // Préfixé si identique à celui de `historic_monuments`
                    monument_id: entry.monument_id,
                    utilisateur_id: entry.utilisateur_id,
                    exigences_evenement: entry.exigences_evenement,
                    participants_estimes: entry.participants_estimes,
                    calendrier_evenement: entry.calendrier_evenement,
                    repartition_budget: entry.repartition_budget,
                    ressources_demandees: entry.ressources_demandees,
                    plan_activites: entry.plan_activites,
                    impact_environnemental: entry.impact_environnemental,
                    cree_le: entry.cree_le,
                    mis_a_jour_le: entry.mis_a_jour_le,
                };

                // Créer un objet `Monument` et associer ses détails
                return {
                    monument: new Monument(monumentData),
                    details: detailsData,
                };
            });

            return result;
        } catch (error) {
            // Gérer les erreurs et afficher des logs appropriés
            console.error("Erreur lors de la récupération des monuments par utilisateur :", error);

            if (error instanceof SyntaxError) {
                console.error("La réponse de l'API n'est pas au format JSON attendu.");
            }

            throw error;
        }
    }



    // Méthode pour récupérer les détails d'un monument spécifique
    static async fetchDetailsByMonumentId(monumentId) {
        try {
            const response = await fetch(
                `http://82.165.56.139/MonaApi/data/backPSQL/api.php/monument_details?monument_id=${monumentId}`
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
        /*return this.falseData;*/

    }

     // Méthode pour récupérer les monuments disponibles à un certain horaire et correspondant aux demandes pour un évènement là-bas
     static async fetchReco(monumentId) {
        try {
            const response = await fetch(
                `http://82.165.56.139/MonaApi/data/backPSQL/api.php/monument_details?monument_id=${monumentId}`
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
        /*return this.falseData;*/

    }

}

export default Monument;

import CONFIG from "../config/config";

class MonumentDetail {
    constructor({
                    id,
                    monument_id,
                    utilisateur_id,
                    exigences_evenement,
                    participants_estimes,
                    repartition_budget,
                    ressources_demandees,
                    plan_activites,
                    impact_environnemental,
                    cree_le,
                    mis_a_jour_le,
                    type_evenements_autorises,
                    zones_accessibles,
                    contraintes_acoustiques,
                    capacite_maximale,
                    disponibilite_stationnement,
                    connectivite_internet,
                    cout_par_heure,
                    niveau_acces_infrastructures,
                    risque_environnemental
                }) {
        this.id = id;
        this.monument_id = monument_id;
        this.utilisateur_id = utilisateur_id;
        this.exigences_evenement = exigences_evenement;
        this.participants_estimes = participants_estimes;
        this.repartition_budget = repartition_budget;
        this.ressources_demandees = ressources_demandees;
        this.plan_activites = plan_activites;
        this.impact_environnemental = impact_environnemental;
        this.cree_le = cree_le;
        this.mis_a_jour_le = mis_a_jour_le;
        this.type_evenements_autorises = type_evenements_autorises;
        this.zones_accessibles = zones_accessibles;
        this.contraintes_acoustiques = contraintes_acoustiques;
        this.capacite_maximale = capacite_maximale;
        this.disponibilite_stationnement = disponibilite_stationnement;
        this.connectivite_internet = connectivite_internet;
        this.cout_par_heure = cout_par_heure;
        this.niveau_acces_infrastructures = niveau_acces_infrastructures;
        this.risque_environnemental = risque_environnemental;
    }

    // Méthode statique pour récupérer tous les détails des monuments
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_details`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails des monuments.");
            }

            return data.map((detail) => new MonumentDetail(detail));
        } catch (error) {
            console.error("Erreur lors de la récupération des détails des monuments :", error);
            throw error;
        }
    }

    // Méthode statique pour récupérer les détails d'un monument spécifique
    static async fetchByMonumentId(monumentId) {
        console.log("Lancement de la fonction fetchByMonumentId avec monumentId =", monumentId);
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_details?monument_id=${monumentId}`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
            }

            console.log("Réponse brute de l'API :", data);

            // Création manuelle de l'objet MonumentDetail
            const monumentDetail = new MonumentDetail({
                id: data.id,
                monument_id: data.monument_id,
                utilisateur_id: data.utilisateur_id,
                exigences_evenement: data.exigences_evenement,
                participants_estimes: data.participants_estimes,
                repartition_budget: data.repartition_budget,
                ressources_demandees: data.ressources_demandees,
                plan_activites: data.plan_activites,
                impact_environnemental: data.impact_environnemental,
                cree_le: data.cree_le,
                mis_a_jour_le: data.mis_a_jour_le,
                type_evenements_autorises: data.type_evenements_autorises,
                zones_accessibles: data.zones_accessibles,
                contraintes_acoustiques: data.contraintes_acoustiques,
                capacite_maximale: data.capacite_maximale,
                disponibilite_stationnement: data.disponibilite_stationnement,
                connectivite_internet: data.connectivite_internet,
                cout_par_heure: data.cout_par_heure,
                niveau_acces_infrastructures: data.niveau_acces_infrastructures,
                risque_environnemental: data.risque_environnemental,
            });

            console.log("Objet MonumentDetail créé :", monumentDetail);
            return monumentDetail;
        } catch (error) {
            console.error("Erreur lors de la récupération des détails du monument :", error);
            throw error;
        }
    }


    // Méthode statique pour récupérer les détails par utilisateur
    static async fetchByUserId(utilisateurId) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monument_details?utilisateur_id=${utilisateurId}`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails liés à l'utilisateur.");
            }

            return data.map((detail) => new MonumentDetail(detail));
        } catch (error) {
            console.error("Erreur lors de la récupération des détails par utilisateur :", error);
            throw error;
        }
    }

    toString() {
        return `MonumentDetail: {
            id: ${this.id},
            monument_id: ${this.monument_id},
            utilisateur_id: ${this.utilisateur_id},
            exigences_evenement: ${this.exigences_evenement},
            participants_estimes: ${this.participants_estimes},
            repartition_budget: ${this.repartition_budget},
            ressources_demandees: ${this.ressources_demandees},
            plan_activites: ${this.plan_activites},
            impact_environnemental: ${this.impact_environnemental},
            cree_le: ${this.cree_le},
            mis_a_jour_le: ${this.mis_a_jour_le},
            type_evenements_autorises: ${this.type_evenements_autorises},
            zones_accessibles: ${this.zones_accessibles},
            contraintes_acoustiques: ${this.contraintes_acoustiques},
            capacite_maximale: ${this.capacite_maximale},
            disponibilite_stationnement: ${this.disponibilite_stationnement},
            connectivite_internet: ${this.connectivite_internet},
            cout_par_heure: ${this.cout_par_heure},
            niveau_acces_infrastructures: ${this.niveau_acces_infrastructures},
            risque_environnemental: ${this.risque_environnemental}
        }`;
    }
}

export default MonumentDetail;

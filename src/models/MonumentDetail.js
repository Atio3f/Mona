import CONFIG from "../config/config";

class MonumentDetail {
    constructor({
                    id,
                    monument_id,
                    utilisateur_id,
                    materiel_disponible,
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
                    risque_environnemental,
                    facture_pdf,
                    etat,
                }) {
        this.id = id;
        this.monument_id = monument_id;
        this.utilisateur_id = utilisateur_id;
        this.materiel_disponible = materiel_disponible;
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
        this.facture_pdf = facture_pdf;
        this.etat = etat;
    }

    
    /**
     * Méthode pour récupérer tous les détails des monuments
     * @returns un array de tous les détails des monuments de la BDD
     */
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details`);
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

    
    /**
     * Méthode pour récupérer les détails d'un monument spécifique
     * @param {*} monumentId id du monument dont on cherche les détails
     * @returns les détails du monument recherché dans la BDD
     */
    static async fetchByMonumentId(monumentId) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details?monument_id=${monumentId}`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails du monument.");
            }

            return new MonumentDetail(data);
        } catch (error) {
            console.error("Erreur lors de la récupération des détails du monument :", error);
            throw error;
        }
    }


    /**
     * Méthode pour récupérer les détails par état(les détails inscrits du monuments sont ils validés ou non?)
     * @param {*} etat etat dont on cherche les détails de monuments, permet de 
     * @returns un array de tous les monuments avec le même état que recherché
     */
    static async fetchByEtat(etat) {
        try {
            etat.replaceAll(" ", "+"); // remplace les espace par des + pour l'url
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details?etat=${etat}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });

            const data = await response.json();
            console.log(data);

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails pour l'état spécifié.");
            }

            return data.map((detail) => new MonumentDetail(detail));
        } catch (error) {
            console.error("Erreur lors de la récupération des détails par état :", error);
            throw error;
        }
    }

    /**
     * Méthode pour mettre à jour un monument sur la BDD
     * @returns si la modification a fonctionné ou non
     */
    async update() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}monuments_details/${this.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    monument_id: this.monument_id,
                    utilisateur_id: this.utilisateur_id,
                    materiel_disponible: this.materiel_disponible,
                    repartition_budget: this.repartition_budget,
                    ressources_demandees: this.ressources_demandees,
                    plan_activites: this.plan_activites,
                    impact_environnemental: this.impact_environnemental,
                    type_evenements_autorises: this.type_evenements_autorises,
                    zones_accessibles: this.zones_accessibles,
                    contraintes_acoustiques: this.contraintes_acoustiques,
                    capacite_maximale: this.capacite_maximale,
                    disponibilite_stationnement: this.disponibilite_stationnement,
                    connectivite_internet: this.connectivite_internet,
                    cout_par_heure: this.cout_par_heure,
                    niveau_acces_infrastructures: this.niveau_acces_infrastructures,
                    risque_environnemental: this.risque_environnemental,
                    facture_pdf: this.facture_pdf,
                    etat: this.etat,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la mise à jour des détails du monument.");
            }

            // Mettre à jour l'objet local avec les nouvelles données retournées par l'API
            Object.assign(this, data);

            return data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour des détails du monument :", error);
            throw error;
        }
    }
}

export default MonumentDetail;

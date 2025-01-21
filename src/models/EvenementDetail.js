import CONFIG from "../config/config";

class EvenementDetail {
    constructor({
                    id,
                    date_debut,
                    date_fin,
                    heure_debut,
                    heure_fin,
                    exterieur,
                    nb_places,
                    prix,
                    note,
                    date_ajout,
                    derniere_ajout,
                    derniere_maj,
                    nb_tickets_vendus,
                    statut_approbation,
                    besoin_parking,
                    niveau_sonore_prev,
                    titre,
                    budget_detaille,
                    equipements_specifiques,
                    id_monument,
                    exigences_sanitaires,
                    type_evenement,
                    besoins_logistiques,
                    description,
                    objet_requis,
                    statut,
                    type,
                    conditions_annulation,
                }) {
                    this.id = id;
                    this.date_debut = date_debut;
                    this.date_fin = date_fin;
                    this.heure_debut = heure_debut;
                    this.heure_fin = heure_fin;
                    this.exterieur = exterieur;
                    this.nb_places = nb_places;
                    this.prix = prix;
                    this.note = note;
                    this.date_ajout = date_ajout;
                    this.derniere_ajout = derniere_ajout;
                    this.derniere_maj = derniere_maj;
                    this.nb_tickets_vendus = nb_tickets_vendus;
                    this.statut_approbation = statut_approbation;
                    this.besoin_parking = besoin_parking;
                    this.niveau_sonore_prev = niveau_sonore_prev;
                    this.titre = titre;
                    this.budget_detaille = budget_detaille;
                    this.equipements_specifiques = equipements_specifiques;
                    this.id_monument = id_monument;
                    this.exigences_sanitaires = exigences_sanitaires;
                    this.type_evenement = type_evenement;
                    this.besoins_logistiques = besoins_logistiques;
                    this.description = description;
                    this.objet_requis = objet_requis;
                    this.statut = statut;
                    this.type = type;
                    this.conditions_annulation = conditions_annulation;
    }

    // Méthode statique pour récupérer tous les détails des événements
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenement`);
            const data = await response.json();

            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails des événements.");
            }

            return data.map((detail) => new EvenementDetail(detail));
        } catch (error) {
            console.error("Erreur lors de la récupération des détails des événements :", error);
            throw error;
        }
    }

    // Méthode statique pour récupérer les détails d'un événement spécifique
    static async fetchByEvenementId(evenementId) {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenement?id=${evenementId}`, {
                method: "GET"
            });
            const data = await response.json();
    
            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des détails de l'événement.");
            }

    
            return data.map((data) =>
                console.log(data)
                /*new EvenementDetail(
                    data.id,
                    data.date_debut,
                    data.date_fin,
                    data.heure,
                    data.exterieur,
                    data.nb_places,
                    data.prix,
                    data.note,
                    data.date_ajout,
                    data.derniere_ajout,
                    data.derniere_maj,
                    data.nb_tickets_vendus,
                    data.statut_approbation,
                    data.besoin_parking,
                    data.niveau_sonore_prev,
                    data.titre,
                    data.budget_detaille,
                    data.equipements_specifiques,
                    data.id_monument,
                    data.exigences_sanitaires,
                    data.type_evenement,
                    data.besoins_logistiques,
                    data.description,
                    data.objet_requis,
                    data.statut,
                    data.type,
                    data.conditions_annulation
                )*/
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des détails de l'événement :", error);
            throw error;
        }
    }
    
    

    // Méthode d'instance pour mettre à jour un événement
    async update() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenement/${this.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: this.id,
                    date_debut: this.date_debut,
                    date_fin: this.date_fin,
                    heure: this.heure,
                    exterieur: this.exterieur,
                    nb_places: this.nb_places,
                    prix: this.prix,
                    note: this.note,
                    date_ajout: this.date_ajout,
                    derniere_ajout: this.derniere_ajout,
                    derniere_maj: this.derniere_maj,
                    nb_tickets_vendus: this.nb_tickets_vendus,
                    statut_approbation: this.statut_approbation,
                    besoin_parking: this.besoin_parking,
                    niveau_sonore_prev: this.niveau_sonore_prev,
                    titre: this.titre,
                    budget_detaille: this.budget_detaille,
                    equipements_specifiques: this.equipements_specifiques,
                    id_monument: this.id_monument,
                    exigences_sanitaires: this.exigences_sanitaires,
                    type_evenement: this.type_evenement,
                    besoins_logistiques: this.besoins_logistiques,
                    description: this.description,
                    objet_requis: this.objet_requis,
                    statut: this.statut,
                    type: this.type,
                    conditions_annulation: this.conditions_annulation,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la mise à jour des détails de l'événement.");
            }

            // Mettre à jour l'objet local avec les nouvelles données retournées par l'API
            Object.assign(this, data);

            return data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour des détails de l'événement :", error);
            throw error;
        }
    }
}

export default EvenementDetail;

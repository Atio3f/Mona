import CONFIG from "../config/config";

// Evenement Class with unchanged attribute names
class Evenement {
    constructor({
                    id,
                    date_debut,
                    date_fin,
                    heure,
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
                    conditions_annulation
                }) {
        this.id = id;
        this.date_debut = date_debut;
        this.date_fin = date_fin;
        this.heure = heure;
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
}

// EvenementDetail Class with unchanged attribute names
class EvenementDetail {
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
                    risque_environnemental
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
    }
}

// Fetch function adapted for the new attributes with unchanged namesc
async function fetchEvenementAndDetails(userId) {
    try {
        const response = await fetch(`${CONFIG.BASE_URL}evenement?user_id=${userId}`);
        const data = await response.json();

        if (!response.ok || !data) {
            throw new Error("Erreur lors de la récupération des données des événements.");
        }

        const evenements = data.map(
            (item) =>
                new Evenement({
                    id: item.id,
                    date_debut: item.date_debut,
                    date_fin: item.date_fin,
                    heure: item.heure,
                    exterieur: item.exterieur,
                    nb_places: item.nb_places,
                    prix: item.prix,
                    note: item.note,
                    date_ajout: item.date_ajout,
                    derniere_ajout: item.derniere_ajout,
                    derniere_maj: item.derniere_maj,
                    nb_tickets_vendus: item.nb_tickets_vendus,
                    statut_approbation: item.statut_approbation,
                    besoin_parking: item.besoin_parking,
                    niveau_sonore_prev: item.niveau_sonore_prev,
                    titre: item.titre,
                    budget_detaille: item.budget_detaille,
                    equipements_specifiques: item.equipements_specifiques,
                    id_monument: item.id_monument,
                    exigences_sanitaires: item.exigences_sanitaires,
                    type_evenement: item.type_evenement,
                    besoins_logistiques: item.besoins_logistiques,
                    description: item.description,
                    objet_requis: item.objet_requis,
                    statut: item.statut,
                    type: item.type,
                    conditions_annulation: item.conditions_annulation
                })
        );

        const evenementDetails = data.map(
            (item) =>
                new EvenementDetail({
                    id: item.id,
                    monument_id: item.monument_id,
                    utilisateur_id: item.utilisateur_id,
                    materiel_disponible: item.materiel_disponible,
                    repartition_budget: item.repartition_budget,
                    ressources_demandees: item.ressources_demandees,
                    plan_activites: item.plan_activites,
                    impact_environnemental: item.impact_environnemental,
                    cree_le: item.cree_le,
                    mis_a_jour_le: item.mis_a_jour_le,
                    type_evenements_autorises: item.type_evenements_autorises,
                    zones_accessibles: item.zones_accessibles,
                    contraintes_acoustiques: item.contraintes_acoustiques,
                    capacite_maximale: item.capacite_maximale,
                    disponibilite_stationnement: item.disponibilite_stationnement,
                    connectivite_internet: item.connectivite_internet,
                    cout_par_heure: item.cout_par_heure,
                    niveau_acces_infrastructures: item.niveau_acces_infrastructures,
                    risque_environnemental: item.risque_environnemental
                })
        );

        console.log(evenementDetails);
        console.log(evenements);

        return { evenements, evenementDetails };
    } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        throw error;
    }
}

export { Evenement, EvenementDetail, fetchEvenementAndDetails };

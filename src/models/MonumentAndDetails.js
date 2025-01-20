import CONFIG from "../config/config";

class Monument {
    constructor({
                    id,
                    nom,
                    reference,
                    type,
                    region,
                    departement,
                    commune,
                    adresse,
                    latitude,
                    longitude,
                    statut_juridique,
                    auteur,
                    datation,
                    siecle,
                    histoire,
                    photo_url,
                    dernieremaj,
                    dateajout,
                    description,
                    etablissement_affectataire,
                    copyright
                }) {
        this.id = id;
        this.nom = nom;
        this.reference = reference;
        this.type = type;
        this.region = region;
        this.departement = departement;
        this.commune = commune;
        this.adresse = adresse;
        this.latitude = latitude;
        this.longitude = longitude;
        this.statut_juridique = statut_juridique;
        this.auteur = auteur;
        this.datation = datation;
        this.siecle = siecle;
        this.histoire = histoire;
        this.photo_url = photo_url;
        this.dernieremaj = dernieremaj;
        this.dateajout = dateajout;
        this.description = description;
        this.etablissement_affectataire = etablissement_affectataire;
        this.copyright = copyright;
    }
}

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

async function fetchMonumentsAndDetails(userId) {
    try {
        const monument_details = await fetch(`${CONFIG.BASE_URL}monuments_details?utilisateur_id=${userId}`);
        const monument_id = await fetch(`${CONFIG.BASE_URL}monuments_details?monument_id=${userId}`);
        const monument = await fetch(`${CONFIG.BASE_URL}historic_monuments?id=${monument_id}`);

        const contentType = monument_details.headers.get("content-type");

        if (!contentType || !contentType.includes("application/json")) {
            throw new Error(`La réponse n'est pas en JSON. Type reçu : ${contentType || "inconnu"}.`);
        }

        const data_monument_details = await monument_details.json();
        const data_monument = await monument.json();
        const data = data_monument_details.concat(data_monument);

        if (!monument_details.ok || !monument_id.ok || !monument.ok || !data) {
            throw new Error(data.message || "Erreur lors de la récupération des monuments liés à l'utilisateur.");
        }

        const monuments = data.map(
            (item) =>
                new Monument({
                    id: item.id,
                    nom: item.nom,
                    reference: item.reference,
                    type: item.type,
                    region: item.region,
                    departement: item.departement,
                    commune: item.commune,
                    adresse: item.adresse,
                    latitude: item.latitude,
                    longitude: item.longitude,
                    statut_juridique: item.statut_juridique,
                    auteur: item.auteur,
                    datation: item.datation,
                    siecle: item.siecle,
                    histoire: item.histoire,
                    photo_url: item.photo_url,
                    dernieremaj: item.dernieremaj,
                    dateajout: item.dateajout,
                    description: item.description,
                    etablissement_affectataire: item.etablissement_affectataire,
                    copyright: item.copyright
                })
        );

        const monumentDetails = data.map(
            (item) =>
                new MonumentDetail({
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

        console.log(monumentDetails);
        console.log(monuments);

        return { monuments, monumentDetails };
    } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        throw error;
    }
}

export { Monument, MonumentDetail, fetchMonumentsAndDetails };

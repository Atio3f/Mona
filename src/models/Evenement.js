import MonumentDisponibilite from "./MonumentDisponibilite";
import CONFIG from "../config/config";

class Evenement {
    constructor(
        id, titre,
        date_debut,
        date_fin,
        heure_debut,
        heure_fin,
        exterieur,
        nb_places,
        prix,
        description,
        objet_requis,
        statut,
        type,
        note,
        date_ajout,
        derniere_maj,
        nb_tickets_vendus,
        id_monument,
        id_user,
        statut_approbation,
        type_evenement,
        besoins_logistiques,
        conditions_annulation,
        niveau_sonore_prev,
        besoin_parking,
        equipements_specifiques,
        exigences_sanitaires,
        budget_detaille
    ) {
        this.id = id;                               
        this.titre = titre;                         
        this.date_debut = date_debut;               
        this.date_fin = date_fin;                   
        this.heure_debut = heure_debut;
        this.heure_fin = heure_fin;                         
        this.exterieur = exterieur;                
        this.nb_places = nb_places;                 
        this.prix = prix;                           
        this.description = description;            
        this.objet_requis = objet_requis;        
        this.statut = statut;                     
        this.type = type;                          
        this.note = note;                          
        this.date_ajout = date_ajout;             
        this.derniere_maj = derniere_maj;           
        this.nb_tickets_vendus = nb_tickets_vendus;
        this.id_monument = id_monument;             
        this.id_user = id_user;         
        this.statut_approbation = statut_approbation; 
        this.type_evenement = type_evenement;      
        this.besoins_logistiques = besoins_logistiques;
        this.conditions_annulation = conditions_annulation; 
        this.niveau_sonore_prev = niveau_sonore_prev;
        this.besoin_parking = besoin_parking;      
        this.equipements_specifiques = equipements_specifiques; 
        this.exigences_sanitaires = exigences_sanitaires;
        this.budget_detaille = budget_detaille;
    }

    /** Envoie une requête à la BDD pour récupérer tous les événements
     * @returns les évènements de la BDD
     *  */ 
    static async fetchAll() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenement`, {
                    method: "GET"
                });
            const data = await response.json();
            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }
            return data.map(
                (event) =>
                    new Evenement(
                        event.id,
                        event.titre,
                        event.date_debut,
                        event.date_fin,
                        event.heure_debut,
                        event.heure_fin,
                        event.exterieur,
                        event.nb_places,
                        event.prix,
                        event.description,
                        event.objet_requis,
                        event.statut,
                        event.type,
                        event.note,
                        event.date_ajout,
                        event.derniere_maj,
                        event.nb_tickets_vendus,
                        event.id_monument,
                        event.id_user,
                        event.statut_approbation,
                        event.type_evenement,
                        event.besoins_logistiques,
                        event.conditions_annulation,
                        event.niveau_sonore_prev,
                        event.besoin_parking,
                        event.equipements_specifiques,
                        event.exigences_sanitaires,
                        event.budget_detaille,
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }
    }

    static async fetchCategories() {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}event_category`, {
                    method: "GET"
                });
            const data = await response.json();
            if (!response.ok || !data) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }
            console.log(data);
            return data.map((cat) => cat.type_evenement);
        } catch (error) {
            console.error("Erreur lors de la récupération des événements :", error);
            throw error;
        }
    }

    static async fetchByCategory(category, itemsPerPage, page) {
            try {
                const response = await fetch(`${CONFIG.BASE_URL}evenement?limit=${itemsPerPage}&offset=${itemsPerPage * (page-1)}`, {
                    method: "GET"
                });
                const data = await response.json();
                if (!response.ok || !data)
                    throw new Error(data.message || "Erreur lors de la récupération des événements");
                console.log(data);
                return data.map(
                    (event) =>
                        new Evenement(
                            event.id,
                            event.titre,
                            event.date_debut,
                            event.date_fin,
                            event.heure_debut,
                            event.heure_fin,
                            event.exterieur,
                            event.nb_places,
                            event.prix,
                            event.description,
                            event.objet_requis,
                            event.statut,
                            event.type,
                            event.note,
                            event.date_ajout,
                            event.derniere_maj,
                            event.nb_tickets_vendus,
                            event.id_monument,
                            event.id_user,
                            event.statut_approbation,
                            event.type_evenement,
                            event.besoins_logistiques,
                            event.conditions_annulation,
                            event.niveau_sonore_prev,
                            event.besoin_parking,
                            event.equipements_specifiques,
                            event.exigences_sanitaires,
                            event.budget_detaille,
                        )
                );
            } catch (error) {
                console.error("Erreur lors de la récupération des événements :", error);
                throw error;
            }
        }

    /** Envoie une requête à la BDD pour récupérer tous les événements d'un utilisateur à partir de son id
     * @param {*} userId id du prestataire dont l'on cherche les évènements
     * @returns les évènements du prestataire avec l'id correspondant
     *  */ 
    static async fetchByUserId(userId) {        
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenement?id_user=${userId}`, {
                method: "GET"
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements par utilisateur");
            }

            return data.map(
                (event) =>
                    new Evenement(
                        event.id,                               
                        event.titre,                         
                        event.date_debut,               
                        event.date_fin,                   
                        event.heure_debut,                         
                        event.heure_fin,                         
                        event.exterieur,                
                        event.nb_places,                 
                        event.prix,                           
                        event.description,            
                        event.objet_requis,        
                        event.statut,                     
                        event.type,                          
                        event.note,                          
                        event.date_ajout,             
                        event.derniere_maj,           
                        event.nb_tickets_vendus,
                        event.id_monument,             
                        event.id_user,         
                        event.statut_approbation, 
                        event.type_evenement,      
                        event.besoins_logistiques,
                        event.conditions_annulation, 
                        event.niveau_sonore_prev,
                        event.besoin_parking,      
                        event.equipements_specifiques, 
                        event.exigences_sanitaires,
                        event.budget_detaille,
                    )
            );
        } catch (error) {
            console.error("Erreur lors de la récupération des événements par utilisateur :", error);
            throw error;
        }
    }

    /**
     * Envoie une requête au serveur pour ajouter un nouvel évènement
     * @param {*} dataCreate dictionnaire de données contenant toutes les données obtenues à partir du formulaire de la page CreateEventView
     * @param {*} prestaId id du prestataire d'évènement qui souhaite organiser l'évènement
     * @param {*} monument monument sélectionné pour accueillir l'évènement
     * @returns si la requête a fonctionné ou non
     */
    static async addEvent(dataCreate, prestaId, monument){
            try {
                const response = await fetch(`${CONFIG.BASE_URL}evenement`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({     
                        "id_user": prestaId ?? -1,
                        "titre": dataCreate["titre"],                      
                        "date_debut": dataCreate["date_debut"],             
                        "date_fin": dataCreate["date_fin"],                 
                        "heure_debut": dataCreate["heure_debut"],     
                        "heure_fin": dataCreate["heure_fin"],                  
                        "exterieur": dataCreate["exterieur"] ? 1 : 0,              
                        "nb_places": dataCreate["nb_places"],              
                        "prix": dataCreate["prix"],                        
                        "description": dataCreate["description"],          
                        "objet_requis": dataCreate["objet_requis"] ?? "",        
                        "type": dataCreate["type"] ?? "",
                        "nb_tickets_vendus": dataCreate["nb_tickets_vendus"] ?? 0,
                        "id_monument": monument.id ?? -1,          
                        "statut_approbation": 0,
                        "type_evenement": dataCreate["type_evenement"],    
                        "besoins_logistiques": "", 
                        "conditions_annulation": "",
                        "niveau_sonore_prev": "50 db", 
                        "besoin_parking": 50,
                        "equipements_specifiques": "", 
                        "exigences_sanitaires": "", 
                        "budget_detaille": "",
                        "note" : 4,
                        "date_ajout" : new Date(),
                        "derniere_maj" : new Date(),
                        "statut" : "EN_ATTENTE"
                    })
                });
  
                return response;
            } catch (error) {
                console.error("Erreur lors de l'ajout d'un évènement.' :", error);
                throw error;
            }
    }

    /**
     * Envoie une requête à la BDD pour supprimer un évènement à partir de son id
     * @param {*} eventId l'id de l'évènement que l'on veut supprimer
     * @returns si l'évènement a bien été supprimé
     */
    static async deleteEvent(eventId){
        try{
            const response = await fetch(`${CONFIG.BASE_URL}evenement`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({id: eventId})
            });
            console.log("Réponse brute reçue :", response);
    
            // Vérifier si la réponse peut être convertie en JSON
            const data = await response.json();
            console.log("Données JSON extraites :", data);
    
            // Vérifier le statut de la réponse
            if (!response.ok || !data) {
                console.error("Erreur signalée par l'API :", data.message || "Statut non OK");
                throw new Error(data.message || "Erreur lors de la suppression de l'évènement");
            }
    
            console.log("Suppression réussie :", data.message);
            return data.message;
        }catch (error) {
            console.error("Erreur lors de la suppression d'un évènement' :", error);
            throw error;
        }
    }
}

export default Evenement;

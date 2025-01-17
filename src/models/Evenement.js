import MonumentDisponibilite from "./MonumentDisponibilite";
import CONFIG from "../config/config";

class Evenement {
    constructor(
        id, titre,
        date_debut,
        date_fin,
        heure,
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
        id_entreprise,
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
        this.heure = heure;                         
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
        this.id_entreprise = id_entreprise;         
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

    //Retire pas les données si la BDD marche un jour sur 2 et que tu me demandes de faire des données fictives
    static falseData(){
        const event1 = new Evenement(14, "Balade", "2025-05-05", "20:00:00", "22:00:00", 3, "Petite balade", 14, 1, []);
        const event2 = new Evenement(15, "Balade en Foret", "2025-01-01", "15:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event3 = new Evenement(16, "Balade en Foret", "2025-01-01", "13:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event4 = new Evenement(17, "Balade en Foret", "2025-01-01", "15:00:00", "20:00:00", 1, "Petite balade à Versailles", 14, 1, []);
        const event5 = new Evenement(18, "Balade de forain", "2025-02-02", "16:00:00", "20:00:00", 1, "Petite balade à Verdun", 14, 1, []);
        return [event1, event2, event3 , event4 , event5];
    }

    // Récupérer tous les événements
    static async fetchAll() {
        //return this.falseData();
        
        try {
            const response = await fetch(`${CONFIG.BASE_URL}evenements`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        "id": this.id,                             
                        "titre": this.titre,                      
                        "date_debut": this.date_debut,             
                        "date_fin": this.date_fin,                 
                        "heure": this.heure,                       
                        "exterieur": this.exterieur,              
                        "nb_places": this.nb_places,              
                        "prix": this.prix,                        
                        "description": this.description,          
                        "objet_requis": this.objet_requis,        
                        "statut": this.statut,                    
                        "type": this.type,                        
                        "note": this.note,                       
                        "date_ajout": this.date_ajout,            
                        "derniere_maj": this.derniere_maj,        
                        "nb_tickets_vendus": this.nb_tickets_vendus,
                        "id_monument": this.id_monument,          
                        "id_entreprise": this.id_entreprise,      
                        "statut_approbation": this.statut_approbation,
                        "type_evenement": this.type_evenement,    
                        "besoins_logistiques": this.besoins_logistiques, 
                        "conditions_annulation": this.conditions_annulation,
                        "niveau_sonore_prev": this.niveau_sonore_prev, 
                        "besoin_parking": this.besoin_parking,    
                        "equipements_specifiques": this.equipements_specifiques, 
                        "exigences_sanitaires": this.exigences_sanitaires, 
                        "budget_detaille": this.budget_detaille  
                    })
                });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erreur lors de la récupération des événements");
            }
            console.log(data);
            return data.map(
                (event) =>
                    new Evenement(
                        event.id,                               
                        event.titre,                         
                        event.date_debut,               
                        event.date_fin,                   
                        event.heure,                         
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
                        event.id_entreprise,         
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

    // Récupérer les événements par utilisateur
    static async fetchByUserId(userId) {
        //return this.falseData().filter((event) => true);
        
        try {
            const url = `http://82.165.56.139/MonaApi/data/backJP/api.php/evenements?responsible_user_id=${userId}`;
            const response = await fetch(url);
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
                        event.heure,                         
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
                        event.id_entreprise,         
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

    async addEvent(){
            try {
                const response = await fetch(`${CONFIG.BASE_URL}evenements`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        "id": this.id,                             
                        "titre": this.titre,                      
                        "date_debut": this.date_debut,             
                        "date_fin": this.date_fin,                 
                        "heure": this.heure,                       
                        "exterieur": this.exterieur,              
                        "nb_places": this.nb_places,              
                        "prix": this.prix,                        
                        "description": this.description,          
                        "objet_requis": this.objet_requis,        
                        "statut": this.statut,                    
                        "type": this.type,                        
                        "note": this.note,                       
                        "date_ajout": this.date_ajout,            
                        "derniere_maj": this.derniere_maj,        
                        "nb_tickets_vendus": this.nb_tickets_vendus,
                        "id_monument": this.id_monument,          
                        "id_entreprise": this.id_entreprise,      
                        "statut_approbation": this.statut_approbation,
                        "type_evenement": this.type_evenement,    
                        "besoins_logistiques": this.besoins_logistiques, 
                        "conditions_annulation": this.conditions_annulation,
                        "niveau_sonore_prev": this.niveau_sonore_prev, 
                        "besoin_parking": this.besoin_parking,    
                        "equipements_specifiques": this.equipements_specifiques, 
                        "exigences_sanitaires": this.exigences_sanitaires, 
                        "budget_detaille": this.budget_detaille  
                    })
                });
  
                const data = await response.json();
    
                if (!response.ok || !data) {
                    throw new Error(data.message || "Erreur lors de l'ajout de la disponibilité.");
                }
    
                return new MonumentDisponibilite(data);
            } catch (error) {
                console.error("Erreur lors de l'ajout de la disponibilité :", error);
                throw error;
            }
    }
}

export default Evenement;

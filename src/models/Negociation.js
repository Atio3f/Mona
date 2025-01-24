class Negociation {
    constructor({ eventId, numberChange, attModified, oldValue, newValue, state, whoChange }) {
        this.eventId = eventId;
        this.numberChange = numberChange;
        this.attModified = attModified;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.state = state;
        this.whoChange = whoChange;
    }

    //Ne pas retirer
    static falseData(){
        const nego1 = new Negociation({
            eventId: 14,
            numberChange: 1,
            attModified: "Prix",
            oldValue: 5,
            newValue: 20,
            state: "refus",
            whoChange: 1
        });
        const nego2 = new Negociation({
            eventId: 18,
            numberChange: 2,
            attModified: "Prix",
            oldValue: 20,
            newValue: 20,
            state: "accepte",
            whoChange: 0
        });
    
        const nego3 = new Negociation({
            eventId: 18,
            numberChange: 3,
            attModified: "Places",
            oldValue: 500,
            newValue: 450,
            state: "refus",
            whoChange: 1
        });
    
        const nego4 = new Negociation({
            eventId: 18,
            numberChange: 1,
            attModified: "Prix",
            oldValue: 60,
            newValue: 50,
            state: "refus",
            whoChange: 1
        });

        return [nego1, nego2, nego3, nego4];
    }

    /**
     * Permet de récupérer toutes les négociations pour un évènement grâce à son id
     * Cette classe a été abandonné en cours de projet pour se concentrer sur des pages plus essentiels, elle n'est donc pas reliée à la BDD pour le moment
     * @param {*} eventId id de l'évènement dont on cherche les négociations
     * @returns toutes les négociations de l'évènement
     */
    static async getNegociationsForEvent(eventId){
        console.log(this.falseData().filter((nego) => true));   
        return this.falseData().filter((nego) => nego.eventId == eventId);
    }
}

export default Negociation;
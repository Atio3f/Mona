class Negociation {
    constructor(
        {eventId,
            numberChange,
            attModified,
            oldValue,
            newValue,
            state,
            whoChange}
    )
    {
        this.eventId = eventId;
        this.numberChange = numberChange;
        this.attModified = attModified;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.state = state;
        this.whoChange = whoChange;  //0 si prestataire et 1 si propriétaire de monuments
    }

    //Ne pas retirer
    static falseData(){
        const nego1 = new Negociation(14, 1, "Prix", 5, 20, "refus", 1);
        const nego2 = new Negociation(14, 2, "Prix", 20, 20, "accepte", 0);
        const nego3 = new Negociation(14, 3, "Places", 500, 450, "refus", 1);
        const nego4 = new Negociation(15, 1, "Prix", 60, 50, "refus", 1);

        return [nego1, nego2, nego3, nego4];
    }

    static async getNegociationsForEvent(eventId){
        return this.falseData();
    }
}

export default Negociation;
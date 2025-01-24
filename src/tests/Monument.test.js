import Evenement from "./Evenement";

beforeEach(() => {
    fetch.resetMocks(); // Réinitialise les mocks avant chaque test
});

describe("Classe Evenement", () => {
    /**
     * Teste l'initialisation d'un objet Evenement avec des données spécifiques.
     * Vérifie que toutes les propriétés de l'objet sont correctement assignées.
     */
    test("devrait initialiser correctement les propriétés", () => {
        const evenement = new Evenement(
            1,
            "Concert",
            "2025-01-01",
            "2025-01-02",
            "19:00",
            "22:00",
            true,
            200,
            25,
            "Description de l'évènement",
            "Aucun",
            "Ouvert",
            "Culturel",
            4.5,
            "2024-12-01",
            "2024-12-05",
            50,
            10,
            2,
            "Approuvé",
            "Type",
            "Besoins",
            "Conditions",
            "Élevé",
            true,
            "Équipements",
            "Sanitaires",
            "5000"
        );

        // Vérifie que les propriétés sont correctement définies
        expect(evenement.id).toBe(1);
        expect(evenement.titre).toBe("Concert");
        expect(evenement.date_debut).toBe("2025-01-01");
        expect(evenement.date_fin).toBe("2025-01-02");
        expect(evenement.nb_places).toBe(200);
    });

    /**
     * Teste la méthode `falseData` pour s'assurer qu'elle retourne des données fictives.
     * Vérifie la structure et les valeurs des données retournées.
     */
    test("devrait retourner correctement les fausses données", () => {
        const falseData = Evenement.falseData();

        // Vérifie que le tableau contient exactement 3 événements fictifs
        expect(falseData).toHaveLength(3);
        // Vérifie que le premier événement a le titre attendu
        expect(falseData[0].titre).toBe("Concert de Jazz");
    });

    /**
     * Teste la méthode `fetchAll` pour récupérer tous les événements depuis l'API.
     * Simule une réponse API et vérifie que les données sont traitées correctement.
     */
    test("devrait récupérer tous les événements depuis l'API", async () => {
        const mockResponse = [
            {
                id: 1,
                titre: "Concert",
                date_debut: "2025-01-01",
                date_fin: "2025-01-02",
                heure_debut: "19:00",
                heure_fin: "22:00",
                exterieur: true,
                nb_places: 200,
                prix: 25,
                description: "Un concert en plein air.",
                objet_requis: "Aucun",
                statut: "Ouvert",
                type: "Concert",
                note: 4.5,
                date_ajout: "2024-12-01",
                derniere_maj: "2024-12-05",
                nb_tickets_vendus: 50,
                id_monument: 10,
                id_user: 2,
                statut_approbation: "Approuvé",
                type_evenement: "Culturel",
                besoins_logistiques: "Besoins",
                conditions_annulation: "Conditions",
                niveau_sonore_prev: "Élevé",
                besoin_parking: true,
                equipements_specifiques: "Équipements",
                exigences_sanitaires: "Sanitaires",
                budget_detaille: "5000",
            },
        ];
        fetch.mockResponseOnce(JSON.stringify(mockResponse));

        const evenements = await Evenement.fetchAll();

        // Vérifie que la méthode retourne exactement un événement
        expect(evenements).toHaveLength(1);
        expect(evenements[0].titre).toBe("Concert");

        // Vérifie que fetch a été appelée avec la bonne URL
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining("evenement"), { method: "GET" });
    });

    /**
     * Teste la méthode `fetchByUserId` pour récupérer les événements d'un utilisateur spécifique.
     * Simule une réponse API et vérifie les données retournées.
     */
    test("devrait récupérer les événements par ID utilisateur", async () => {
        const mockResponse = [
            {
                id: 2,
                titre: "Conférence",
                date_debut: "2025-03-01",
                date_fin: "2025-03-01",
                heure_debut: "10:00",
                heure_fin: "12:00",
            },
        ];
        fetch.mockResponseOnce(JSON.stringify(mockResponse));

        const evenements = await Evenement.fetchByUserId(2);

        // Vérifie que la méthode retourne un événement spécifique
        expect(evenements).toHaveLength(1);
        expect(evenements[0].titre).toBe("Conférence");

        // Vérifie que fetch a été appelée avec le bon paramètre
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining("id_user=2"), { method: "GET" });
    });

    /**
     * Teste la méthode `addEvent` pour gérer une requête d'ajout d'événement.
     * Simule une requête réussie et vérifie que les données sont envoyées correctement.
     */
    test("devrait gérer la requête d'ajout d'événement", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Évènement ajouté avec succès" }), { status: 200 });

        const dataCreate = {
            titre: "Nouvel événement",
            date_debut: "2025-05-01",
            date_fin: "2025-05-01",
            heure_debut: "15:00",
            heure_fin: "18:00",
            exterieur: true,
            nb_places: 100,
            prix: 20,
            description: "Un nouvel événement passionnant.",
        };
        const monument = { id: 5 };

        const response = await Evenement.addEvent(dataCreate, 3, monument);

        // Vérifie que la requête a réussi
        expect(response.ok).toBe(true);

        // Vérifie que fetch a été appelée correctement
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining("evenement"), expect.any(Object));
    });

    /**
     * Teste la méthode `deleteEvent` pour gérer une requête de suppression d'événement.
     * Simule une requête réussie et vérifie que l'API est appelée correctement.
     */
    test("devrait gérer la requête de suppression d'événement", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Évènement supprimé avec succès" }), { status: 200 });

        const response = await Evenement.deleteEvent(1);

        // Vérifie que fetch a été appelée avec les bons paramètres
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining("evenement"), expect.any(Object));
    });
});

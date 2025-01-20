// ../../config/monumentAttributes.js

const monumentAttributes = [
    { key: "monument_id", label: "Nom du Monument", type: "search" },
    {
        key: "materiel_disponible",
        label: "Matériel Disponible",
        type: "checkbox",
        options: [
            "Scène",
            "Écran géant",
            "Éclairage",
            "Chaises",
            "Sonorisation",
            "Espace extérieur",
        ],
    },
    {
        key: "ressources_demandees",
        label: "Ressources Demandées",
        type: "checkbox",
        options: [
            "Groupes électrogènes",
            "Techniciens",
            "Vidéoprojecteurs",
            "Stands alimentaires",
            "WiFi",
            "Sécurité",
        ],
    },
    {
        key: "type_evenements_autorises",
        label: "Types d'Évènements Autorisés",
        type: "checkbox",
        options: [
            "Concerts",
            "Conférences",
            "Spectacles",
            "Foires",
            "Expositions",
            "Ateliers",
        ],
    },
    {
        key: "zones_accessibles",
        label: "Zones Accessibles",
        type: "checkbox",
        options: [
            "Esplanade centrale",
            "Jardins",
            "Terrasses",
            "Salles intérieures",
            "Parking",
            "Entrées principales",
        ],
    },
    {
        key: "connectivite_internet",
        label: "Connectivité Internet",
        type: "checkbox",
        options: ["WiFi", "Ethernet", "4G", "Pas de connexion"],
    },
    {
        key: "risque_environnemental",
        label: "Risque Environnemental",
        type: "checkbox",
        options: [
            "Risque météo",
            "Déchets plastiques",
            "Pollution sonore",
            "Émissions CO2",
            "Dégradation des sols",
        ],
    },
    { key: "repartition_budget", label: "Répartition du Budget", type: "text" },
    { key: "plan_activites", label: "Plan des Activités", type: "text" },
    { key: "contraintes_acoustiques", label: "Contraintes Acoustiques", type: "text" },
    { key: "capacite_maximale", label: "Capacité Maximale", type: "number" },
    { key: "disponibilite_stationnement", label: "Disponibilité du Stationnement", type: "number" },
    { key: "cout_par_heure", label: "Coût par Heure (€)", type: "number" },
    { key: "niveau_acces_infrastructures", label: "Niveau d'Accès aux Infrastructures", type: "text" },
    { key: "facture_pdf", label: "Facture d'eau ou d'électricité", type: "file" },
];

export default monumentAttributes;

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Monument from "../../models/Monument"; // Assurez-vous que le chemin est correct
import "../../css/CreateMonumentDetailsForm.css";

const CreateMonumentDetailsForm = ({ onClose, onSave }) => {
    const attributes = [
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

    const [formData, setFormData] = useState({});
    const [fileData, setFileData] = useState(null);
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        const initialData = {};
        if (user && user.id) {
            initialData.utilisateur_id = user.id;
        }
        setFormData(initialData);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFileData(file);
        if (file) {
            const fileUrl = URL.createObjectURL(file);
            setPdfPreviewUrl(fileUrl);
        } else {
            setPdfPreviewUrl("");
        }
    };

    const handleSave = () => {
        const completeData = { ...formData, facture_pdf: fileData };
        onSave(completeData);
    };

    return (
        <div className="overlay">
            <div className="create-form-overlay">
                <div className="popup-form">
                    <div className="popup-form-content">
                        <h3>Ajouter un nouveau monument</h3>
                        <div className="file-section">
                            <div className="file-upload">
                                <label htmlFor="facture-pdf">Choisir un fichier PDF</label>
                                <input
                                    type="file"
                                    id="facture-pdf"
                                    name="facture_pdf"
                                    accept="application/pdf"
                                    onChange={handleFileChange}
                                />
                                {fileData && <p>{fileData.name}</p>}
                            </div>
                            {pdfPreviewUrl && (
                                <div className="pdf-preview">
                                    <iframe
                                        src={pdfPreviewUrl}
                                        title="Aperçu du PDF"
                                        style={{
                                            width: "100%",
                                            height: "400px",
                                            border: "1px solid #dca986",
                                            borderRadius: "5px",
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="navigation-buttons">
                        <button onClick={onClose}>Précédent</button>
                        <button onClick={handleSave}>Enregistrer</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

CreateMonumentDetailsForm.propTypes = {
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default CreateMonumentDetailsForm;
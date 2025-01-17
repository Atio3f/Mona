import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Monument from "../models/Monument";
import MonumentListItem from "./MonumentListItem";
import CreateMonumentDetailsForm from "./pop-up/CreateMonumentDetailsForm"; // Import du formulaire de création
import { ToastContainer, toast } from "react-toastify";
import { TbBuildingStore, TbPlus } from "react-icons/tb"; // Icone "Ajouter"
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";
import "../css/MonumentsManagerCRUD.css";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";
import { MdOutlineAddHome } from "react-icons/md";

const chateauIcon = new L.DivIcon({
    html: ReactDOMServer.renderToString(<TbBuildingStore style={{ color: "#0077FF", fontSize: "48px" }} />),
    className: "custom-chateau-icon",
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48],
});

const MonumentsManagerCRUD = () => {
    const [monumentsWithDetails, setMonumentsWithDetails] = useState([]);
    const [selectedMonument, setSelectedMonument] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false); // État pour afficher/masquer le formulaire de création

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role == 2) {
            console.log("User connected :", user);
            Monument.fetchByUserId(user.id)
                .then((data) => setMonumentsWithDetails(data))
                .catch((error) => {
                    console.error("Erreur lors du chargement des monuments :", error);
                    toast.error("Erreur lors du chargement des monuments.");
                });
        } else {
            toast.warn("Accès refusé. Vous n'êtes pas autorisé à gérer les monuments.");
        }
    }, []);

    const CenterMapOnMonument = ({ monument }) => {
        const map = useMap();
        useEffect(() => {
            if (monument?.latitude && monument?.longitude) {
                map.setView([monument.latitude, monument.longitude], 15);
            }
        }, [monument, map]);
        return null;
    };

    const handleSaveNewMonument = () => {
        setShowCreateForm(false);
        Monument.fetchByUserId(JSON.parse(sessionStorage.getItem("user")).id) // Rafraîchir la liste après ajout
            .then((data) => setMonumentsWithDetails(data))
            .catch((error) => console.error("Erreur lors du rafraîchissement des monuments :", error));
    };

    return (
        <div className="monuments-manager-container">
            <ToastContainer autoClose={3000} />
            <div className="main-content">
                {/* Partie gauche : Liste des monuments */}
                <div className="monuments-list">
                    <div className="list-header">
                        <h3>Mes monuments</h3>

                        <MdOutlineAddHome className="add-monument-button"
                                          onClick={() => setShowCreateForm(true)}
                                          title="Ajouter un monument" />
                    </div>
                    <ul>
                        {monumentsWithDetails.map(({ monument, details }) => (
                            <MonumentListItem
                                key={monument.id}
                                monument={monument}
                                details={details}
                                isActive={selectedMonument?.monument?.id === monument.id}
                                onSelect={() => setSelectedMonument({ monument, details })}
                            />
                        ))}
                    </ul>
                </div>

                {/* Partie droite : Carte OpenStreetMap */}
                <div className="map-container">
                    <MapContainer
                        center={[46.603354, 1.888334]} // Centre par défaut (France)
                        zoom={6}
                        style={{ height: "100%", width: "100%" }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        />
                        {monumentsWithDetails.map(({ monument }) => (
                            <Marker
                                key={monument.id}
                                position={[monument.latitude, monument.longitude]}
                                icon={chateauIcon}
                            >
                                <Popup>
                                    <strong>{monument.nom}</strong>
                                    <br />
                                    {monument.commune}
                                </Popup>
                            </Marker>
                        ))}
                        {selectedMonument && (
                            <CenterMapOnMonument monument={selectedMonument.monument} />
                        )}
                    </MapContainer>
                </div>
            </div>

            {/* Affichage du formulaire de création */}
            {showCreateForm && (
                <CreateMonumentDetailsForm
                    onClose={() => setShowCreateForm(false)}
                    onSave={handleSaveNewMonument}
                />
            )}
        </div>
    );
};

export default MonumentsManagerCRUD;

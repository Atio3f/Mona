import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Monument from "../models/Monument";
import { ToastContainer, toast } from "react-toastify";
import { TbBuildingStore } from "react-icons/tb";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";
import "../css/MonumentsManagerCRUD.css";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";

// Créer une icône Leaflet personnalisée pour les châteaux
const chateauIcon = new L.DivIcon({
    html: ReactDOMServer.renderToString(<TbBuildingStore style={{ color: "#0077FF", fontSize: "24px" }} />),
    className: "custom-chateau-icon",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
});

const MonumentsManagerCRUD = () => {
    const [monuments, setMonuments] = useState([]);
    const [selectedMonument, setSelectedMonument] = useState(null);

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            Monument.fetchByUserId(user.id)
                .then((data) => setMonuments(data))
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

    return (
        <div className="monuments-manager-container">
            <ToastContainer autoClose={3000} />
            <div className="main-content">
                {/* Partie gauche : Liste des monuments */}
                <div className="monuments-list">
                    <h3>Mes monuments</h3>
                    <ul>
                        {monuments.map((monument) => (
                            <li
                                key={monument.id}
                                onClick={() => setSelectedMonument(monument)}
                                className={`monument-item ${
                                    selectedMonument?.id === monument.id ? "active" : ""
                                }`}
                            >
                                <ul className="monument-details">
                                    <li><strong>Nom :</strong> {monument.name}</li>
                                    <li><strong>Commune :</strong> {monument.commune}</li>
                                    <li><strong>Type :</strong> {monument.type || "N/A"}</li>
                                    <li><strong>Description :</strong> {monument.description || "Aucune description"}</li>
                                    <li><strong>Date de création :</strong> {monument.creationDate || "Inconnue"}</li>
                                    <li><strong>Propriétaire :</strong> {monument.owner || "Non spécifié"}</li>
                                    <li><strong>Latitude :</strong> {monument.latitude}</li>
                                    <li><strong>Longitude :</strong> {monument.longitude}</li>
                                </ul>
                            </li>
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
                        {monuments.map((monument) => (
                            <Marker
                                key={monument.id}
                                position={[monument.latitude, monument.longitude]}
                                icon={chateauIcon} // Icône personnalisée
                            >
                                <Popup>
                                    <strong>{monument.name}</strong>
                                    <br />
                                    {monument.commune}
                                </Popup>
                            </Marker>
                        ))}
                        {selectedMonument && (
                            <CenterMapOnMonument monument={selectedMonument} />
                        )}
                    </MapContainer>
                </div>
            </div>
        </div>
    );
};

export default MonumentsManagerCRUD;

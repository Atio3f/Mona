import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Monument from "../models/Monument";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";
import "../css/MonumentsManagerCRUD.css";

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
                                <div className="monument-card">
                                    <h4>{monument.name}</h4>
                                    <p>{monument.commune}</p>
                                    <p>Type : {monument.type || "N/A"}</p>
                                </div>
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
                        {selectedMonument && (
                            <Marker position={[selectedMonument.latitude, selectedMonument.longitude]}>
                                <Popup>
                                    <strong>{selectedMonument.name}</strong>
                                    <br />
                                    {selectedMonument.commune}
                                </Popup>
                            </Marker>
                        )}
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
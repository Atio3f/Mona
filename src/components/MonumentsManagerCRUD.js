import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { fetchMonumentsAndDetails } from "../models/MonumentAndDetails";
import MonumentListItem from "./MonumentListItem";
import CreateMonumentDetailsForm from "./pop-up/CreateMonumentDetailsForm";
import { ToastContainer, toast } from "react-toastify";
import { MdOutlineAddHome } from "react-icons/md";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";
import "../css/MonumentsManagerCRUD.css";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";
import { TbBuildingStore } from "react-icons/tb";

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
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === 2) {
            fetchMonumentsAndDetails(user.id)
                .then(({ monuments, monumentDetails }) => {
                    console.log("Monuments :", monuments);
                    console.log("MonumentDetails :", monumentDetails);

                    setMonumentsWithDetails(
                        monuments.map((monument) => ({
                            monument,
                            details: monumentDetails.find((detail) => detail.monument_id === monument.id),
                        }))
                    );
                })
                .catch((error) => {
                    console.error("Erreur lors du chargement des monuments :", error);
                    toast.error("Erreur lors du chargement des monuments.");
                });
        } else {
            toast.warn("Accès refusé. Vous n'êtes pas autorisé à gérer les monuments.");
        }
    }, []);


    const handleSaveNewMonument = () => {
        setShowCreateForm(false);
        const user = JSON.parse(sessionStorage.getItem("user"));
        fetchMonumentsAndDetails(user.id)
            .then(({ monuments, monumentDetails }) =>
                setMonumentsWithDetails(
                    monuments.map((monument) => ({
                        monument,
                        details: monumentDetails.find((detail) => detail.monument_id === monument.id),
                    }))
                )
            )
            .catch((error) => console.error("Erreur lors du rafraîchissement des monuments :", error));
    };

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
            <ToastContainer autoClose={3000} limit={1} />
            <div className="main-content">
                <div className="monuments-list">
                    <div className="list-header">
                        <h3>Mes monuments</h3>
                        <MdOutlineAddHome
                            className="add-monument-button"
                            onClick={() => setShowCreateForm(true)}
                            title="Ajouter un monument"
                        />
                    </div>
                    <ul>
                        {monumentsWithDetails.map(({ monument, details }) => (
                            <MonumentListItem
                                key={monument.id}
                                monument={monument}
                                details={details || {}} // Passer un objet vide si les détails sont manquants
                                isActive={selectedMonument?.monument?.id === monument.id}
                                onSelect={() => setSelectedMonument({ monument, details })}
                            />
                        ))}
                    </ul>
                </div>

                <div className="map-container">
                    <MapContainer
                        center={[46.603354, 1.888334]}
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
                        {selectedMonument && <CenterMapOnMonument monument={selectedMonument.monument} />}
                    </MapContainer>
                </div>
            </div>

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

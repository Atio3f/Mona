import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import { FaPenNib, FaTrashAlt, FaCog } from "react-icons/fa"; // Icône Paramètres
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
//import "../css/EventsManagerView.css";


const EventsManagerView = () => {
    const [evenements, setEvenements] = useState([]);
    const [evenementsUtil, setEvenementsUtil] = useState({}); //évènements de l'utilisateur connecté
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "EventManager") {
            Evenement.fetchByResponsibleUser(user.id)
                .then((data) => setEvenementsUtil(data))
                .catch(() => toast.error("Erreur lors du chargement des monuments."));
        } else {
            toast.warn("Accès refusé.");
        }
        console.log(evenementsUtil);
    }, []);
}
export default EventsManagerView;
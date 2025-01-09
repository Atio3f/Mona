import React, { useState, useEffect } from "react";
import Evenement from "../models/Evenement";
import Header from "../components/Header"; // Composant pour le header
import EventsManagerCRUD from "../components/EventsManagerCRUD";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/EventsManagerView.css"; // Fichier CSS spécifique
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";

const EventsManagerView = () => {
    const [evenements, setEvenements] = useState([]); // Tous les événements
    const [evenementsUtil, setEvenementsUtil] = useState([]); // Événements de l'utilisateur connecté
    const [isPanelOpen, setIsPanelOpen] = useState(false); // État du panneau
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté
    // Charger les événements selon l'utilisateur connecté
    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user")); // Récupérer les infos utilisateur
        if (user && user.role === "EventManager") {
            setCurrentUser(user);
            // Si l'utilisateur est un EventManager, charger ses événements
            Evenement.fetchByResponsibleUser(user.id)
                .then((data) => {
                    setEvenementsUtil(data); // Mettre à jour les événements filtrés
                })
                .catch(() => toast.error("Erreur lors du chargement des évènements."));
        } else {
            toast.warn("Accès refusé.");
        }
    }, []); // Exécuté une seule fois au montage du composant


    return (
        <div className="events-manager-view">
            {/* Header avec logo et gestion utilisateur */}
           {/*<Header  username={currentUser ? currentUser.name : ""} />*/}

            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>
            <EventsManagerCRUD />
            <div className="crud-container">
                <h1>Gestion des événements</h1>
                
            </div>
        </div>
    );
};

export default EventsManagerView;

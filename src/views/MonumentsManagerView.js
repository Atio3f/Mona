import React, { useState, useEffect } from "react";
import MonumentsManagerCRUD from "../components/MonumentsManagerCRUD"; // Import du CRUD
import Header from "../components/Header"; // Composant pour le header
import "../css/MonumentsManagerView.css"; // Fichier CSS spécifique
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";

const MonumentsManagerView = () => {
    const [currentUser, setCurrentUser] = useState(null); // Utilisateur connecté

    useEffect(() => {
        // Vérifier si un utilisateur est connecté
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (user && user.role === "MonumentManager") {
            setCurrentUser(user);
        } else {
            alert("Vous n'avez pas l'autorisation d'accéder à cette page.");
        }
    }, []);

    return (
        <div className="monuments-manager-view">
            {/* Header avec logo et gestion utilisateur */}
            {/*<Header username={currentUser ? currentUser.name : ""} />*/}

            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>

            {/* Intégration du composant CRUD */}
            <div className="crud-container">
                {currentUser && <MonumentsManagerCRUD />}
            </div>
        </div>
    );
};

export default MonumentsManagerView;

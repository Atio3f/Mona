import React from "react";
import "../css/PrivacyPolicy.css";
import { Link } from "react-router-dom";
import logo from "../data/logo.png";
import texte from "../data/TexteMonaClair.png";

const PrivacyPolicy = () => {
    return (
        <div className="privacy-policy-container">
            {/* Titre principal centré */}
            

            {/* Logo */}
            <Link to="/home" className="logo-container">
                <img src={logo} alt="Logo du projet" className="project-logo" />
                <img src={texte} alt="Mona" className="app-title" />
            </Link>
            <h1 className="page-title">Mona</h1>
            {/* Contenu de la politique de confidentialité */}
            <div className="privacy-policy-content">
                <h2>Politique de Confidentialité</h2>
                <p className="privacy-paragraph">
                    <strong>Date d'entrée en vigueur :</strong> 01/12/2024
                </p>
                <p className="privacy-paragraph">
                    La gestion des données personnelles constitue un enjeu central pour notre organisation. À travers cette
                    politique de confidentialité, nous détaillons les mécanismes de collecte, d'utilisation et de protection
                    des informations sensibles, en conformité avec les standards, notamment le Règlement Général sur la
                    Protection des Données.
                </p>
                <h3>1-Données collectées et finalités associées :</h3>
                <p className="privacy-paragraph">
                    Dans le cadre de l'inscription et de l'utilisation de notre application, les informations suivantes
                    peuvent être collectées :
                </p>
                <ul className="privacy-list">
                    <li>
                        <strong>Identité (nom et prénom) :</strong> Permet une identification unique et nécessaire à la
                        personnalisation des services.
                    </li>
                    <li>
                        <strong>Adresse électronique :</strong> Sert d'identifiant principal et assure la communication des
                        notifications liées à l'utilisation de l'application.
                    </li>
                    <li>
                        <strong>Date de naissance :</strong> Confirme l'éligibilité de l'utilisateur selon les critères d'âge
                        requis et contribue à l'adaptation des fonctionnalités.
                    </li>
                    <li>
                        <strong>Mot de passe :</strong> Assure la sécurisation des accès aux données personnelles stockées.
                    </li>
                </ul>
                <h3>2-Modalités de traitement des données :</h3>
                <p className="privacy-paragraph">Les traitements appliqués visent les objectifs suivants :</p>
                <ul className="privacy-list">
                    <li>Authentification et gestion des comptes utilisateurs.</li>
                    <li>Sécurisation de l'accès aux services via des mécanismes de chiffrement et d'identification.</li>
                    <li>Personnalisation des interactions pour mieux répondre aux attentes des utilisateurs.</li>
                    <li>
                        Communication proactive concernant les mises à jour ou tout changement relatif aux services.
                    </li>
                </ul>
                <h3>3-Droits des utilisateurs :</h3>
                <p className="privacy-paragraph">En tant que détenteur des données, vous bénéficiez de droits spécifiques :</p>
                <ul className="privacy-list">
                    <li>
                        <strong>Accès :</strong> Obtenir une copie des données stockées vous concernant.
                    </li>
                    <li>
                        <strong>Rectification :</strong> Corriger les données inexactes ou incomplètes.
                    </li>
                    <li>
                        <strong>Effacement :</strong> Demander la suppression des informations personnelles dans des
                        conditions définies.
                    </li>
                    <li>
                        <strong>Portabilité :</strong> Recevoir vos données dans un format structuré, couramment utilisé et
                        lisible par une machine.
                    </li>
                </ul>
                <p className="privacy-paragraph">
                    Pour exercer vos droits, veuillez adresser vos demandes à : <strong>support-data@monadev.fr</strong>
                </p>
                <p className="disclaimer">
                    Les données personnelles seront conservées uniquement pendant la période nécessaire à la réalisation des
                    objectifs précités ou conformément aux obligations légales en vigueur. Une fois la finalité atteinte ou
                    sur demande de l'utilisateur, les données seront effacées dans un délai raisonnable.
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import monument1 from "../assets/monument1.jpg";
import escape1 from "../assets/escape.jpg";
import logo from "../data/logo.png";
import logo_text from "../data/TexteMona.png";
import EventSearchPopup from "../components/pop-up/EventSearchPopup";
import "../css/HomeView.css";
import CONFIG from "../config/config";
import Evenement from "../models/Evenement";
import EventListView from "./EventListView";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";

const HomeView = () => {
  const [events, setEvents] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [toggleText, setToggleText] = useState(true); // Pour gérer l'alternance du texte
  const { user, logout } = useContext(AuthContext);
  const fetchEvents = async (filters) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = `${CONFIG.BASE_URL}monument_evenement?${queryParams}`;

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        console.error("Erreur API :", response.status, response.statusText);
        return;
      }

      const text = await response.text();
      if (text.trim() === "") {
        setEvents([]);
        setShowResults(true);
        return;
      }

      const data = JSON.parse(text);
      const transformedEvents = data.map(
        (event) =>
          new Evenement(
            event.id,
            event.titre,
            event.date_debut,
            event.date_fin,
            event.heure_debut,
            event.heure_fin,
            event.exterieur,
            event.nb_places,
            event.prix,
            event.description,
            event.objet_requis,
            event.statut,
            event.type,
            event.note,
            event.date_ajout,
            event.derniere_maj,
            event.nb_tickets_vendus,
            event.id_monument,
            event.id_user,
            event.statut_approbation,
            event.type_evenement,
            event.besoins_logistiques,
            event.conditions_annulation,
            event.niveau_sonore_prev,
            event.besoin_parking,
            event.equipements_specifiques,
            event.exigences_sanitaires,
            event.budget_detaille
          )
      );

      setEvents(transformedEvents);
      setShowResults(true);
    } catch (error) {
      console.error("Erreur lors de la recherche :", error);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => setShowPopup(true), 500);
    return () => clearTimeout(timeout);
  }, []);

  // Effet pour alterner le texte du lien
  useEffect(() => {
    const interval = setInterval(() => {
      setToggleText((prevToggle) => !prevToggle);
    }, 2000); // Change toutes les 2 secondes

    return () => clearInterval(interval); // Nettoyage à la suppression du composant
  }, []);
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className="home-view">
      {!showResults ? (
        <>
          <header className="home-header">
            <Link
              to="/event"
              className="logo-container logo-home-page-container"
            >
              <img src={logo} alt="logo" className="logo" />
              <img src={logo_text} alt="logo-text" className="logo-text" />
            </Link>
            <div className="actions home-header-home-page">
              <Link to="/register">
                <u>
                  Ajouter son premier
                  {toggleText ? " monument" : " événement"}
                </u>
              </Link>
              {!user ? (
                <Link to="/login">Se connecter</Link>
              ) : <Link to="/profile">{user.prenom + user.nom}</Link>}
            
              
            </div>
          </header>

          <main className="main-content">
            <section className="search-and-image-section">
              <img src={monument1} alt="Monument" className="monument-image" />

              <div className="search-container">
                {showPopup && (
                  <motion.div
                    className="popup-container"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    style={{ overflow: "visible" }}
                  >
                    <EventSearchPopup onSearch={fetchEvents} />
                  </motion.div>
                )}
              </div>
              <img src={escape1} alt="Escape Event" className="escape-image" />
            </section>
            <section id="apropos" className="apropos-section">
              <h1>Choisissez votre rôle</h1>
              <div className="user-types">
                <div className="user-type">
                  <h2>Visiteurs</h2>
                  <p>
                    En tant que visiteur, vous avez la possibilité de découvrir
                    et réserver des événements uniques organisés dans des
                    monuments historiques. Que ce soit des visites guidées
                    immersives, des escape games, des projections ou encore des
                    reconstitutions historiques, Mona vous permet d'explorer le
                    patrimoine culturel de manière interactive et enrichissante.
                  </p>
                </div>
                <div className="user-type">
                  <h2>Propriétaires de monuments</h2>
                  <p>
                    Vous possédez un site historique ? Grâce à Mona, vous pouvez
                    mettre en avant votre monument en l'inscrivant sur notre
                    plateforme. Vous pouvez publier des informations détaillées,
                    gérer les disponibilités et proposer des événements afin
                    d’attirer un nouveau public. Mona vous aide ainsi à
                    valoriser votre patrimoine tout en générant des revenus pour
                    assurer sa préservation.
                  </p>
                </div>
                <div className="user-type">
                  <h2>Prestataires d'événements</h2>
                  <p>
                    Vous êtes un organisateur d'événements culturels ? Mona vous
                    permet de collaborer avec des propriétaires de monuments
                    pour proposer des expériences uniques. Planifiez et gérez
                    vos activités directement via la plateforme, bénéficiez
                    d'une visibilité accrue et attirez un public passionné par
                    l’histoire et la culture.
                  </p>
                </div>
              </div>
              <div className="call-to-action">
                <button
                  className="boutton-pas-discret bouton-register-home-page"
                  onClick={handleRegisterClick}
                >
                  Rejoignez-nous dès maintenant !
                </button>
              </div>
            </section>
          </main>
        </>
      ) : (
        <EventListView given_events={events} />
      )}
    </div>
  );
};

export default HomeView;
//                     />
